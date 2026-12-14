![工作坊完成徽章](https://img.shields.io/badge/GitHub_Copilot_實戰工作坊-已完成-1F883D?style=for-the-badge&logo=githubcopilot&logoColor=white)

# 待辦清單 Web App

這是一個在 GitHub Copilot 實戰工作坊中完成的待辦清單 Web App。專案著重於以純前端技術建立可直接使用的介面、管理待辦事項狀態，並練習使用 GitHub Copilot Agent Mode、MCP 與提示詞工作流程完成開發工作。

## 線上展示

https://rei-muscle.github.io/my-copilot-workshop/

## 功能

- 新增待辦事項，送出後自動清空輸入欄並維持輸入焦點。
- 透過勾選核取方塊標記事項為已完成或未完成。
- 刪除單一待辦事項。
- 在「全部」、「未完成」及「已完成」三種條件間篩選待辦事項。
- 顯示目前未完成事項數量。
- 依篩選結果顯示對應的空清單提示。
- 使用瀏覽器 `localStorage` 保存待辦事項及深淺色主題設定。
- 支援淺色與深色主題，可手動切換，未設定偏好時也會依系統主題顯示。

## 技術

- HTML：建立頁面結構與語意化表單元素。
- CSS：負責版面、篩選按鈕狀態、深淺色主題與響應式視覺呈現。
- 原生 JavaScript：處理新增、完成、刪除、篩選、主題切換及畫面更新。
- 不使用任何前端框架或套件。
- 從瀏覽器的 `localStorage` 讀取與儲存待辦事項及主題偏好，不需要後端資料庫。

## 開發方式

本專案在 GitHub Copilot 實戰工作坊中，以 Agent Mode 協助進行程式修改與工作流程操作。開發時使用專案中的 `.github/copilot-instructions.md` 作為協作規則，並透過 `.github/prompts/fix-issue.prompt.md` 中定義的提示詞處理指定 Issue。

提示詞工作流程包含閱讀 Issue、提出修改計畫、建立修正分支、修改程式、提交與推送，以及透過 GitHub MCP 工具建立 Pull Request。此流程將重複性的開發步驟拆成明確順序，便於依照需求逐步執行並保留人工確認與驗證。

## 我學到什麼

- 如何將簡單的需求拆解為可實際驗證的前端功能。
- 如何透過瀏覽器 `localStorage` 實作資料的本機保存與讀取。
- 如何使用 Agent Mode、MCP 與專案提示詞建立較一致的 agentic workflow。
- 如何在修改前確認範圍、完成後提供瀏覽器驗證步驟，並讓人類保留最終確認。
