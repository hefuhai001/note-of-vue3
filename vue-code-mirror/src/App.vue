<template>
  <div class="app">
    <header class="app-header">
      <h1>CodeMirror Editor</h1>
      <p>通用代码编辑器组件 —— 支持多语言语法高亮</p>
    </header>

    <section class="toolbar">
      <div class="toolbar-group">
        <label>语言：</label>
        <select v-model="language" class="select-input">
          <option v-for="lang in languages" :key="lang.value" :value="lang.value">
            {{ lang.label }}
          </option>
        </select>
      </div>

      <div class="toolbar-group">
        <label>主题：</label>
        <button
          :class="['theme-btn', { active: theme === 'light' }]"
          @click="theme = 'light'"
        >
          浅色
        </button>
        <button
          :class="['theme-btn', { active: theme === 'dark' }]"
          @click="theme = 'dark'"
        >
          深色
        </button>
      </div>

      <div class="toolbar-group">
        <label>
          <input type="checkbox" v-model="readonly" />
          只读
        </label>
      </div>
    </section>

    <section class="editor-section">
      <CodeMirrorEditor
        v-model="code"
        :language="language"
        :theme="theme"
        :readonly="readonly"
        height="500px"
        :tab-size="2"
      />
    </section>

    <section class="output-section">
      <h3>编辑器内容（实时同步）</h3>
      <pre class="output-block"><code>{{ code }}</code></pre>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CodeMirrorEditor from '@/components/CodeMirrorEditor.vue'

const language = ref('js')
const theme = ref('light')
const readonly = ref(false)

const code = ref(`// 欢迎使用 CodeMirror 6 编辑器组件
// 在左侧下拉菜单中选择不同的语言来体验语法高亮效果
function greet(name) {
  return \`Hello, \${name}! Welcome to CodeMirror.\`;
}

const message = greet('开发者');
console.log(message);
`)

const languages = [
  { label: 'JavaScript', value: 'js' },
  { label: 'TypeScript', value: 'ts' },
  { label: 'JSX (React)', value: 'jsx' },
  { label: 'JSON', value: 'json' },
  { label: 'Python', value: 'python' },
  { label: 'Java', value: 'java' },
  { label: 'C', value: 'c' },
  { label: 'C++', value: 'cpp' },
  { label: 'Go', value: 'go' },
  { label: 'HTML', value: 'html' },
  { label: 'CSS', value: 'css' },
  { label: 'SQL', value: 'sql' },
  { label: 'Markdown', value: 'markdown' },
  { label: 'XML', value: 'xml' },
]

const sampleCodes = {
  js: `// JavaScript 示例
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(\`fibonacci(10) = \${result}\`);

// 箭头函数
const double = (x) => x * 2;
[1, 2, 3, 4, 5].map(double).forEach(console.log);
`,
  ts: `// TypeScript 示例
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

function formatUser(user: User): string {
  return \`用户: \${user.name} (\${user.email})\`;
}

const admin: User = {
  id: 1,
  name: 'Admin',
  email: 'admin@example.com',
  role: 'admin',
};

console.log(formatUser(admin));
`,
  jsx: `// React JSX 示例
import React, { useState } from 'react';

interface Props {
  title: string;
}

const Counter: React.FC<Props> = ({ title }) => {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h2>{title}</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </div>
  );
};

export default Counter;
`,
  json: `{
  "name": "vue-code-mirror",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.5.0",
    "codemirror": "^6.0.0"
  }
}
`,
  python: `# Python 示例
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

# 使用示例
numbers = [3, 6, 8, 10, 1, 2, 1]
sorted_nums = quicksort(numbers)
print(f"排序结果: {sorted_nums}")

# 列表推导式
squares = [x**2 for x in range(10)]
print(f"平方数: {squares}")
`,
  java: `// Java 示例
import java.util.*;

public class BinarySearchTree<T extends Comparable<T>> {
    private Node root;

    private class Node {
        T value;
        Node left, right;

        Node(T value) {
            this.value = value;
        }
    }

    public void insert(T value) {
        root = insertRec(root, value);
    }

    private Node insertRec(Node node, T value) {
        if (node == null) return new Node(value);
        int cmp = value.compareTo(node.value);
        if (cmp < 0) node.left = insertRec(node.left, value);
        else if (cmp > 0) node.right = insertRec(node.right, value);
        return node;
    }

    public void inorder() {
        inorderRec(root);
    }

    private void inorderRec(Node node) {
        if (node != null) {
            inorderRec(node.left);
            System.out.print(node.value + " ");
            inorderRec(node.right);
        }
    }
}
`,
  c: `// C 语言示例
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

typedef struct {
    int  id;
    char name[20];
    int  score;
} Student;

int cmp(const void *a, const void *b) {
    return ((Student*)b)->score - ((Student*)a)->score;
}

int main(int argc, char *argv[]) {
    if (argc != 3) {
        printf("Usage: %s <rows> <output.txt>\n", argv[0]);
        return 0;
    }
    int rows = atoi(argv[1]);
    const char *file = argv[2];
    srand((unsigned)time(NULL));

    Student *stu = malloc(rows * sizeof(Student));
    printf("==== 生成数据 ====\n");
    for (int i = 0; i < rows; ++i) {
        stu[i].id = i + 1;
        snprintf(stu[i].name, sizeof(stu[i].name), "Stu%03d", i + 1);
        stu[i].score = 60 + rand() % 41;   // 60~100
        printf("%3d  %-6s  %3d\n", stu[i].id, stu[i].name, stu[i].score);
    }

    qsort(stu, rows, sizeof(Student), cmp);
    printf("\n==== 排序后 ====\n");
    for (int i = 0; i < rows; ++i)
        printf("%3d  %-6s  %3d\n", stu[i].id, stu[i].name, stu[i].score);

    FILE *fp = fopen(file, "w");
    if (!fp) { perror("fopen"); return 1; }
    for (int i = 0; i < rows; ++i)
        fprintf(fp, "%d,%s,%d\n", stu[i].id, stu[i].name, stu[i].score);
    fclose(fp);
    printf("\n==== 已写入 %s ====\n", file);

    /* 读回验证 */
    fp = fopen(file, "r");
    printf("==== 读回验证 ====\n");
    char line[64];
    while (fgets(line, sizeof(line), fp)) {
        printf("%s", line);
    }
    fclose(fp);

    free(stu);
    return 0;
}
`,
  cpp: `// C++ 示例
#include <iostream>
#include <vector>
#include <memory>
#include <algorithm>

template<typename T>
class Matrix {
private:
    std::vector<std::vector<T>> data;
    size_t rows, cols;

public:
    Matrix(size_t r, size_t c) : rows(r), cols(c) {
        data.resize(rows, std::vector<T>(cols));
    }

    Matrix operator*(const Matrix& other) const {
        Matrix result(rows, other.cols);
        for (size_t i = 0; i < rows; ++i) {
            for (size_t j = 0; j < other.cols; ++j) {
                for (size_t k = 0; k < cols; ++k) {
                    result.data[i][j] += data[i][k] * other.data[k][j];
                }
            }
        }
        return result;
    }

    friend std::ostream& operator<<(std::ostream& os, const Matrix& m) {
        for (const auto& row : m.data) {
            for (const auto& val : row) {
                os << val << "\\t";
            }
            os << "\\n";
        }
        return os;
    }
};
`,
  go: `// Go 语言示例
package main

import (
    "fmt"
    "sync"
    "time"
)

func worker(id int, jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {
    defer wg.Done()
    for job := range jobs {
        fmt.Printf("Worker %d processing job %d\\n", id, job)
        time.Sleep(time.Second)
        results <- job * 2
    }
}

func main() {
    const numJobs = 10
    jobs := make(chan int, numJobs)
    results := make(chan int, numJobs)
    var wg sync.WaitGroup

    for w := 1; w <= 3; w++ {
        wg.Add(1)
        go worker(w, jobs, results, &wg)
    }

    for j := 1; j <= numJobs; j++ {
        jobs <- j
    }
    close(jobs)

    wg.Wait()
    close(results)

    for result := range results {
        fmt.Printf("Result: %d\\n", result)
    }
}
`,
  html: `<!-- HTML 示例 -->
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>示例页面</title>
  <style>
    body {
      font-family: system-ui, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
    }
    .card {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 1.5rem;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello, World!</h1>
    <p>这是一个 HTML 示例</p>
    <button onclick="alert('点击!')">点击我</button>
  </div>
</body>
</html>
`,
  css: `/* CSS 示例 */
:root {
  --primary: #646cff;
  --secondary: #535bf2;
  --bg: #ffffff;
  --text: #213547;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Inter, system-ui, sans-serif;
  color: var(--text);
  background: var(--bg);
}

.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.grid-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #242424;
    --text: rgba(255, 255, 255, 0.87);
  }
}
`,
  sql: `-- SQL 示例
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    title VARCHAR(200) NOT NULL,
    content TEXT,
    status VARCHAR(20) DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_status ON posts(status);

-- 查询示例
SELECT
    u.username,
    p.title,
    p.created_at
FROM users u
JOIN posts p ON u.id = p.user_id
WHERE p.status = 'published'
ORDER BY p.created_at DESC
LIMIT 10;
`,
  markdown: `# Markdown 示例

## 代码块

### JavaScript
\`\`\`javascript
function hello() {
  console.log("Hello, Markdown!");
}
\`\`\`

### Python
\`\`\`python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
\`\`\`

## 列表

1. 有序列表项
2. 有序列表项
3. 有序列表项

- 无序列表项
- 无序列表项
- 无序列表项

## 其他格式

**粗体文本** *斜体文本* ~~删除线~~

> 引用块内容
`,
  xml: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>
    <artifactId>my-app</artifactId>
    <version>1.0-SNAPSHOT</version>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
            <version>3.2.0</version>
        </dependency>
    </dependencies>
</project>
`,
}

// 切换语言时自动切换示例代码
import { watch } from 'vue'
watch(language, (newLang) => {
  if (sampleCodes[newLang]) {
    code.value = sampleCodes[newLang]
  }
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Inter, system-ui, -apple-system, sans-serif;
  background: #f5f7fa;
  color: #213547;
  min-height: 100vh;
}

.app {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem;
}

.app-header {
  text-align: center;
  margin-bottom: 2rem;
}

.app-header h1 {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #646cff, #42d392);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.app-header p {
  margin-top: 0.5rem;
  color: #666;
  font-size: 1rem;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  align-items: center;
  margin-bottom: 1rem;
  padding: 1rem 1.25rem;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.toolbar-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.toolbar-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #555;
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.select-input {
  padding: 0.375rem 0.75rem;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #333;
  background: #fff;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s;
}

.select-input:focus {
  border-color: #646cff;
  box-shadow: 0 0 0 2px rgba(100, 108, 255, 0.15);
}

.theme-btn {
  padding: 0.375rem 0.875rem;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  font-size: 0.875rem;
  background: #fff;
  cursor: pointer;
  transition: all 0.2s;
  color: #555;
}

.theme-btn.active {
  background: #646cff;
  color: #fff;
  border-color: #646cff;
}

.theme-btn:hover:not(.active) {
  border-color: #646cff;
  color: #646cff;
}

.editor-section {
  margin-bottom: 1.5rem;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.output-section {
  background: #fff;
  border-radius: 8px;
  padding: 1.25rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.output-section h3 {
  font-size: 0.875rem;
  font-weight: 600;
  color: #555;
  margin-bottom: 0.75rem;
}

.output-block {
  background: #1e1e2e;
  color: #cdd6f4;
  padding: 1rem;
  border-radius: 6px;
  font-size: 0.8125rem;
  line-height: 1.6;
  max-height: 300px;
  overflow: auto;
  font-family: 'Cascadia Code', 'Fira Code', 'JetBrains Mono', 'Consolas', monospace;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>