# eShop 前端專案

以 Vue 3 建立的電商前端，串接 Spring Boot + PostgreSQL 後端 API。介面採用 Soft UI。

## 技術

- Vue 3 + Vite
- Vue Router
- Pinia
- Axios
- CSS Soft UI 設計系統

## 啟動方式

```bash
npm run dev
```

前端預設網址：`http://localhost:5173`

建置正式檔案：

```bash
npm run build
```

## 後端連線

前端 API 位址目前設定為：

```text
http://localhost:8080/eshop/api
```

請先啟動後端專案，並確認其允許 `http://localhost:5173` 的 CORS 與 Cookie Session。

## 功能地圖

```text
首頁
├─ 商品分類入口
└─ 商品目錄
   ├─ 分類篩選
   ├─ 九筆分頁
   └─ 商品詳情與加入購物車

購物車
├─ 訪客購物車（localStorage）
├─ 會員購物車（後端 API）
├─ 商品數量調整、移除與清空
└─ 登入後同步訪客商品至會員購物車

會員
├─ 註冊與登入（HttpSession Cookie）
├─ 導覽列會員選單與登出
└─ 會員中心
   ├─ 基本資料
   ├─ 修改密碼
   ├─ 收件地址管理
   └─ 訂單列表與訂單詳情
```

## 購物車與登入規則

1. 未登入時，商品儲存在瀏覽器的訪客購物車。
2. 登入成功後，訪客購物車會同步至後端會員購物車。
3. 同步成功後會移除訪客資料，避免下次登入重複加入商品。
4. 已登入會員的新增、修改、移除與清空購物車，皆由後端 API 處理。
5. 登出後回到訪客模式，不會顯示其他會員的購物車資料。

## 主要頁面

| 頁面 | 路徑 |
| --- | --- |
| 首頁 | `/` |
| 商品目錄 | `/products` |
| 商品詳情 | `/product/:id` |
| 購物車 | `/cart` |
| 登入／註冊 | `/login`、`/register` |
| 會員中心 | `/member` |
| 基本資料 | `/profile` |
| 修改密碼 | `/member/password` |
| 收件地址 | `/member/addresses` |
| 我的訂單 | `/member/orders` |

## 測試方式

1. 先由註冊頁建立測試帳號，再登入。
2. 在未登入狀態加入商品，確認顯示「已加入訪客購物車」。
3. 登入後確認商品被同步，重新整理頁面後購物車仍存在。
4. 在會員中心測試基本資料、密碼、收件地址與訂單查詢。

## 測試

- 帳號：jameswong
- 密碼：123456
