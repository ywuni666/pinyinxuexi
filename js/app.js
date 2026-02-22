// API 配置
const API_BASE_URL = 'https://api.kie.ai/api/v1/jobs';
const API_KEY_STORAGE = 'nano_banana_api_key';

// 全局状态
let currentTaskId = null;

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  initApiKey();
  initSceneSelect();
  initEventListeners();
});

// 初始化 API Key
function initApiKey() {
  const savedKey = localStorage.getItem(API_KEY_STORAGE);
  if (savedKey) {
    document.getElementById('apiKey').value = savedKey;
    document.getElementById('keyStatus').textContent = '已加载';
    document.getElementById('keyStatus').style.color = 'green';
  }
}

// 保存 API Key
function saveApiKey() {
  const key = document.getElementById('apiKey').value.trim();
  if (key) {
    localStorage.setItem(API_KEY_STORAGE, key);
    document.getElementById('keyStatus').textContent = '已保存';
    document.getElementById('keyStatus').style.color = 'green';
  }
}

// 初始化场景选择器
function initSceneSelect() {
  const select = document.getElementById('sceneSelect');
  const scenes = getAvailableScenes();
  scenes.forEach(scene => {
    const option = document.createElement('option');
    option.value = scene;
    option.textContent = scene;
    select.appendChild(option);
  });
}

// 初始化事件监听
function initEventListeners() {
  document.getElementById('saveKeyBtn').addEventListener('click', saveApiKey);

  document.getElementById('sceneSelect').addEventListener('change', (e) => {
    const scene = e.target.value;
    if (scene) {
      showWordPreview(scene);
    } else {
      hideWordPreview();
    }
  });

  document.getElementById('generateBtn').addEventListener('click', handleGenerate);
}

// 显示词库预览
function showWordPreview(scene) {
  const words = getWordsByScene(scene);
  if (!words) return;

  const container = document.getElementById('wordContent');
  container.innerHTML = `
    <div class="word-category">
      <h4>核心角色与设施</h4>
      <div class="word-list">
        ${words.core.map(w => `<span class="word-tag">${w.pinyin} ${w.chinese}</span>`).join('')}
      </div>
    </div>
    <div class="word-category">
      <h4>常见物品/工具</h4>
      <div class="word-list">
        ${words.items.map(w => `<span class="word-tag">${w.pinyin} ${w.chinese}</span>`).join('')}
      </div>
    </div>
    <div class="word-category">
      <h4>环境与装饰</h4>
      <div class="word-list">
        ${words.environment.map(w => `<span class="word-tag">${w.pinyin} ${w.chinese}</span>`).join('')}
      </div>
    </div>
  `;
  document.getElementById('wordPreview').classList.remove('hidden');
}

function hideWordPreview() {
  document.getElementById('wordPreview').classList.add('hidden');
}

// 获取 API Key
function getApiKey() {
  return localStorage.getItem(API_KEY_STORAGE) || document.getElementById('apiKey').value.trim();
}

// 显示错误
function showError(message) {
  const errorEl = document.getElementById('errorMsg');
  errorEl.textContent = message;
  errorEl.classList.remove('hidden');
  setTimeout(() => errorEl.classList.add('hidden'), 5000);
}

// 隐藏错误
function hideError() {
  document.getElementById('errorMsg').classList.add('hidden');
}

// 处理生成请求
async function handleGenerate() {
  hideError();

  const apiKey = getApiKey();
  if (!apiKey) {
    showError('请先输入并保存 API Key');
    return;
  }

  const scene = document.getElementById('sceneSelect').value;
  const title = document.getElementById('titleInput').value.trim();

  if (!scene || !title) {
    showError('请选择场景并输入标题');
    return;
  }

  // 获取词库
  const words = getWordsByScene(scene);
  if (!words) {
    showError('未找到场景词库');
    return;
  }

  // 生成提示词
  const prompt = buildPrompt(scene, title, words);

  // 禁用按钮，显示进度
  document.getElementById('generateBtn').disabled = true;
  showProgress();

  try {
    // 创建任务
    const taskId = await createTask(apiKey, prompt);
    currentTaskId = taskId;

    // 轮询任务状态
    const imageUrls = await pollTaskStatus(apiKey, taskId);

    // 显示结果
    showResult(imageUrls);
  } catch (error) {
    showError(error.message);
  } finally {
    document.getElementById('generateBtn').disabled = false;
  }
}

// 创建任务
async function createTask(apiKey, prompt) {
  const response = await fetch(`${API_BASE_URL}/createTask`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'nano-banana-pro',
      input: {
        prompt: prompt,
        image_input: [],
        aspect_ratio: '3:4',
        resolution: '2K',
        output_format: 'png'
      }
    })
  });

  const data = await response.json();

  if (data.code !== 200) {
    throw new Error(`创建任务失败: ${data.msg}`);
  }

  return data.data.taskId;
}

// 轮询任务状态
async function pollTaskStatus(apiKey, taskId, maxAttempts = 30) {
  for (let i = 0; i < maxAttempts; i++) {
    const response = await fetch(`${API_BASE_URL}/recordInfo?taskId=${taskId}`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    const data = await response.json();

    if (data.code !== 200) {
      throw new Error(`查询失败: ${data.msg}`);
    }

    const task = data.data;

    // 更新进度
    updateProgress(Math.min(90, 10 + (i / maxAttempts) * 80));

    if (task.state === 'success') {
      updateProgress(100);
      const result = JSON.parse(task.resultJson);
      return result.resultUrls || [];
    }

    if (task.state === 'fail') {
      throw new Error(`生成失败: ${task.failMsg || '未知错误'}`);
    }

    // 等待 2 秒后重试
    await sleep(2000);
  }

  throw new Error('任务超时，请稍后重试');
}

// 显示进度
function showProgress() {
  document.getElementById('progressSection').classList.remove('hidden');
  document.getElementById('resultSection').classList.add('hidden');
  updateProgress(10);
  document.getElementById('progressText').textContent = '正在生成中，请稍候...';
}

// 更新进度
function updateProgress(percent) {
  document.getElementById('progressFill').style.width = percent + '%';
}

// 显示结果
function showResult(imageUrls) {
  document.getElementById('progressSection').classList.add('hidden');
  document.getElementById('progressText').textContent = '生成完成！';

  const container = document.getElementById('resultImages');
  container.innerHTML = imageUrls.map(url => `
    <img src="${url}" alt="生成的小报">
  `).join('');

  // 设置下载链接
  const downloadBtn = document.getElementById('downloadBtn');
  downloadBtn.href = imageUrls[0];

  document.getElementById('resultSection').classList.remove('hidden');
}

// 延迟函数
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
