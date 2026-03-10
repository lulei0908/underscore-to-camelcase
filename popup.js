// 下划线转驼峰命名函数
function underscoreToCamelCase(str) {
    if (!str || typeof str !== 'string') {
        return '';
    }
    
    // 去除首尾空格，转换为小写
    const trimmedStr = str.trim().toLowerCase();
    
    if (!trimmedStr.includes('_')) {
        // 如果没有下划线，直接返回原字符串
        return trimmedStr;
    }
    
    // 分割字符串
    const parts = trimmedStr.split('_');
    
    // 第一个单词保持小写，后续单词首字母大写
    const camelCaseStr = parts.map((part, index) => {
        if (index === 0) {
            return part;
        }
        return part.charAt(0).toUpperCase() + part.slice(1);
    }).join('');
    
    return camelCaseStr;
}

// 复制文本到剪贴板
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        const copyBtn = document.getElementById('copyBtn');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '已复制！';
        copyBtn.classList.add('copied');
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('复制失败:', err);
        alert('复制失败，请手动复制文本');
    });
}

// 转换函数
function convertText() {
    const inputText = document.getElementById('inputText').value;
    const outputText = document.getElementById('outputText');
    
    if (!inputText.trim()) {
        outputText.textContent = '请输入要转换的文本';
        outputText.style.color = '#ff6b6b';
        return;
    }
    
    const result = underscoreToCamelCase(inputText);
    outputText.textContent = result;
    outputText.style.color = '#333';
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    const convertBtn = document.getElementById('convertBtn');
    const copyBtn = document.getElementById('copyBtn');
    const inputText = document.getElementById('inputText');
    
    // 绑定转换按钮点击事件
    convertBtn.addEventListener('click', convertText);
    
    // 绑定复制按钮点击事件
    copyBtn.addEventListener('click', function() {
        const outputText = document.getElementById('outputText').textContent;
        if (outputText && outputText !== '等待输入...' && outputText !== '请输入要转换的文本') {
            copyToClipboard(outputText);
        }
    });
    
    // 绑定回车键转换
    inputText.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            convertText();
        }
    });
    
    // 输入框获取焦点时清空提示
    inputText.addEventListener('focus', function() {
        const outputText = document.getElementById('outputText');
        if (outputText.textContent === '等待输入...') {
            outputText.textContent = '';
        }
    });
    
    // 自动聚焦到输入框
    inputText.focus();
});

// 添加一些测试用例
function testConversions() {
    const testCases = [
        { input: 'hello_world', expected: 'helloWorld' },
        { input: 'my_variable_name', expected: 'myVariableName' },
        { input: 'user_first_name', expected: 'userFirstName' },
        { input: 'work_buddy', expected: 'workBuddy' },
        { input: 'test', expected: 'test' },
        { input: 'alreadyCamelCase', expected: 'alreadycamelcase' },
        { input: '', expected: '' },
        { input: '  test_with_spaces  ', expected: 'testWithSpaces' }
    ];
    
    console.log('测试转换功能:');
    testCases.forEach(testCase => {
        const result = underscoreToCamelCase(testCase.input);
        const status = result === testCase.expected ? '✓' : '✗';
        console.log(`${status} ${testCase.input} -> ${result} (期望: ${testCase.expected})`);
    });
}

// 在开发模式下运行测试
if (process.env.NODE_ENV === 'development') {
    testConversions();
}