const state = {
  view: "dashboard",
  role: "hr",
  activeItemId: "core-1",
  approvalTab: "pending",
  archiveQuery: "",
  submitted: false,
};

const roles = {
  hr: "HR 管理员",
  manager: "部门负责人",
  employee: "离职员工",
  receiver: "接收人",
};

const navItems = [
  ["dashboard", "工作台", "layout"],
  ["handover", "交接详情", "fileText"],
  ["approval", "审批中心", "checkCircle"],
  ["archive", "档案管理", "archive"],
  ["templates", "模板库", "layers"],
  ["analytics", "数据看板", "barChart"],
  ["settings", "配置中心", "settings"],
];

const tasks = [
  {
    id: "T202606-018",
    name: "张明",
    dept: "解决方案部",
    role: "高级项目经理",
    receiver: "陈悦",
    approver: "周远",
    initiated: "2026-06-18",
    due: "2026-06-28",
    progress: 74,
    status: "填报中",
    risk: "核心岗位",
    overdue: false,
  },
  {
    id: "T202606-012",
    name: "王琪",
    dept: "产品中心",
    role: "产品专家",
    receiver: "刘洋",
    approver: "韩雪",
    initiated: "2026-06-14",
    due: "2026-06-22",
    progress: 58,
    status: "逾期",
    risk: "关键资料缺失",
    overdue: true,
  },
  {
    id: "T202606-009",
    name: "赵宁",
    dept: "客户成功部",
    role: "客户成功经理",
    receiver: "宋佳",
    approver: "林岚",
    initiated: "2026-06-16",
    due: "2026-06-24",
    progress: 92,
    status: "审批中",
    risk: "待审批",
    overdue: false,
  },
  {
    id: "T202606-006",
    name: "李然",
    dept: "研发中心",
    role: "前端工程师",
    receiver: "许舟",
    approver: "周远",
    initiated: "2026-06-17",
    due: "2026-06-25",
    progress: 100,
    status: "待接收确认",
    risk: "低风险",
    overdue: false,
  },
];

const handoverItems = [
  {
    id: "core-1",
    category: "核心项目类",
    name: "智慧园区二期项目交接",
    importance: "high",
    status: "填写中",
    owner: "张明",
    updated: "2026-06-21 16:42",
    progress: 82,
    fields: {
      projectName: "智慧园区二期项目",
      projectNo: "P-2025-0918",
      projectStatus: "验收准备",
      owner: "张明",
      contact: "客户方 IT 负责人 / 陈工",
      plan: "完成验收材料补齐，推进客户签章，跟进三处历史问题关闭。",
      issue: "门禁联调偶发超时；报表导出需补充客户字段。",
    },
    files: ["详细设计文档 V3.2.pdf", "验收问题清单.xlsx", "报价与变更记录.zip"],
    comments: ["已补充客户对接人", "报价文件需确认是否为最终版"],
  },
  {
    id: "core-2",
    category: "核心项目类",
    name: "核心客户续约事项",
    importance: "high",
    status: "未填写",
    owner: "张明",
    updated: "2026-06-19 10:18",
    progress: 38,
    fields: {
      projectName: "",
      projectNo: "",
      projectStatus: "进行中",
      owner: "张明",
      contact: "",
      plan: "",
      issue: "",
    },
    files: [],
    comments: ["客户联系人、下一步计划缺失"],
  },
  {
    id: "normal-1",
    category: "一般项目类",
    name: "日常运营报表维护",
    importance: "medium",
    status: "已通过",
    owner: "张明",
    updated: "2026-06-20 14:12",
    progress: 100,
    fields: {
      projectName: "运营日报自动化",
      projectNo: "OPS-DAILY",
      projectStatus: "稳定运行",
      owner: "张明",
      contact: "运营组 / 孙洁",
      plan: "每周一检查调度记录。",
      issue: "无",
    },
    files: ["日报维护手册.docx", "调度配置截图.png"],
    comments: ["接收人已确认可用"],
  },
  {
    id: "normal-2",
    category: "一般项目类",
    name: "非核心系统账号清单",
    importance: "medium",
    status: "待审核",
    owner: "张明",
    updated: "2026-06-22 09:04",
    progress: 90,
    fields: {
      projectName: "账号权限回收清单",
      projectNo: "ACC-2026-06",
      projectStatus: "待回收",
      owner: "张明",
      contact: "IT 服务台",
      plan: "离职日前完成账号冻结与权限回收。",
      issue: "飞书审批机器人权限待确认。",
    },
    files: ["账号清单.xlsx"],
    comments: ["提交审批后由 IT 复核"],
  },
  {
    id: "other-1",
    category: "其他文件类",
    name: "工具手册与参考资料",
    importance: "low",
    status: "已通过",
    owner: "张明",
    updated: "2026-06-18 17:20",
    progress: 100,
    fields: {
      projectName: "交付工具包",
      projectNo: "DOC-KIT",
      projectStatus: "归档",
      owner: "张明",
      contact: "交付支持组",
      plan: "后续按目录查阅。",
      issue: "无",
    },
    files: ["工具手册.pdf", "部署脚本说明.md"],
    comments: ["资料完整"],
  },
];

const approvalRows = [
  { id: "A-240", title: "赵宁离职交接审批", dept: "客户成功部", status: "审批中", initiated: "2026-06-16", due: "2026-06-24", progress: 92 },
  { id: "A-239", title: "张明核心项目交接审批", dept: "解决方案部", status: "待补正", initiated: "2026-06-18", due: "2026-06-28", progress: 74 },
  { id: "A-236", title: "李然研发资产交接审批", dept: "研发中心", status: "待确认", initiated: "2026-06-17", due: "2026-06-25", progress: 100 },
];

const archives = [
  ["ARC-2026-0008", "钱峰", "交付中心", "2026-06-18", "5 年", "封存"],
  ["ARC-2026-0007", "郑楠", "财务部", "2026-06-12", "2 年", "封存"],
  ["ARC-2026-0006", "沈一", "研发中心", "2026-06-06", "5 年", "即将到期"],
  ["ARC-2026-0005", "顾晓", "市场部", "2026-05-29", "2 年", "封存"],
];

const templates = [
  { name: "项目经理交接模板", desc: "核心项目、客户关系、报价与验收", version: "V4", required: "14 个必填字段", scope: "HR 全局" },
  { name: "研发工程师交接模板", desc: "代码仓库、环境配置、缺陷记录", version: "V3", required: "11 个必填字段", scope: "研发中心" },
  { name: "客户成功交接模板", desc: "客户档案、续约节点、风险事项", version: "V2", required: "12 个必填字段", scope: "客户成功部" },
  { name: "财务岗位交接模板", desc: "账套、发票、付款计划、审计资料", version: "V5", required: "18 个必填字段", scope: "财务部" },
];

const auditLogs = [
  ["2026-06-22 09:22", "张明", "保存草稿", "智慧园区二期项目", "成功"],
  ["2026-06-22 08:40", "林岚", "导出报表", "6 月交接统计", "成功"],
  ["2026-06-21 18:12", "周远", "驳回补正", "核心客户续约事项", "需补正"],
];

const STORAGE_KEY = "handover-platform-state-v2";

function loadAppData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (Array.isArray(saved.tasks)) tasks.splice(0, tasks.length, ...saved.tasks);
    if (Array.isArray(saved.handoverItems)) handoverItems.splice(0, handoverItems.length, ...saved.handoverItems);
    if (Array.isArray(saved.approvalRows)) approvalRows.splice(0, approvalRows.length, ...saved.approvalRows);
    if (Array.isArray(saved.templates)) templates.splice(0, templates.length, ...saved.templates.map(normalizeTemplate));
    if (Array.isArray(saved.auditLogs)) auditLogs.splice(0, auditLogs.length, ...saved.auditLogs);
  } catch (error) {
    console.warn("本地状态读取失败，已使用默认数据", error);
  }
}

function saveAppData() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      tasks,
      handoverItems,
      approvalRows,
      templates,
      auditLogs,
    })
  );
}

function normalizeTemplate(template) {
  if (Array.isArray(template)) {
    const [name, desc, version, required, scope] = template;
    return { name, desc, version, required, scope };
  }
  return template;
}

function today() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function nowText() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function addAudit(type, target, result = "成功", actor = "林岚") {
  auditLogs.unshift([nowText(), actor, type, target, result]);
  if (auditLogs.length > 30) auditLogs.length = 30;
  saveAppData();
}

loadAppData();

const viewRoot = document.querySelector("#viewRoot");
const pageTitle = document.querySelector("#pageTitle");
const navList = document.querySelector("#navList");
const roleSwitch = document.querySelector("#roleSwitch");
const roleName = document.querySelector("#roleName");
const globalSearch = document.querySelector("#globalSearch");

function icon(name) {
  const paths = {
    layout: '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="M8 13h8"></path><path d="M8 17h6"></path>',
    checkCircle: '<path d="M9 12l2 2 4-5"></path><circle cx="12" cy="12" r="9"></circle>',
    archive: '<path d="M3 7h18"></path><path d="M5 7v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7"></path><path d="M8 3h8l2 4H6z"></path><path d="M10 12h4"></path>',
    layers: '<path d="M12 2 2 7l10 5 10-5-10-5z"></path><path d="m2 17 10 5 10-5"></path><path d="m2 12 10 5 10-5"></path>',
    barChart: '<path d="M3 3v18h18"></path><path d="M8 17V9"></path><path d="M13 17V5"></path><path d="M18 17v-6"></path>',
    settings: '<path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5z"></path><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06A2 2 0 1 1 7.03 3.8l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.36.15.7.36 1 .6.3.25.7.4 1.1.4H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15z"></path>',
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21h4"></path>',
    plus: '<path d="M12 5v14"></path><path d="M5 12h14"></path>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="M7 10l5 5 5-5"></path><path d="M12 15V3"></path>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="M17 8l-5-5-5 5"></path><path d="M12 3v12"></path>',
    clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"></path><circle cx="12" cy="12" r="3"></circle>',
    x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><path d="M17 21v-8H7v8"></path><path d="M7 3v5h8"></path>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7z"></path><path d="M22 2 11 13"></path>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.fileText}</svg>`;
}

function mountIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icon(node.dataset.icon);
  });
}

function statusClass(status) {
  if (["已通过", "已完成", "封存"].includes(status)) return "ok";
  if (["逾期", "待补正", "即将到期", "被驳回"].includes(status)) return "danger";
  if (["审批中", "待审核", "填报中", "待确认", "待接收确认"].includes(status)) return "warn";
  return "info";
}

function importanceLabel(level) {
  return { high: "高重要", medium: "中重要", low: "低重要" }[level];
}

function toast(message) {
  const node = document.querySelector("#toast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => node.classList.remove("show"), 2600);
}

function setView(view) {
  state.view = view;
  state.submitted = false;
  render();
}

function renderNav() {
  navList.innerHTML = navItems
    .map(
      ([id, label, iconName]) => `
      <button class="nav-item ${state.view === id ? "active" : ""}" type="button" data-view="${id}">
        <span data-icon="${iconName}"></span>
        <span>${label}</span>
      </button>
    `
    )
    .join("");
  navList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });
  mountIcons(navList);
}

function render() {
  renderNav();
  roleName.textContent = roles[state.role];
  const current = navItems.find(([id]) => id === state.view);
  pageTitle.textContent = current ? current[1] : "统一工作台";
  const views = {
    dashboard: renderDashboard,
    handover: renderHandover,
    approval: renderApproval,
    archive: renderArchive,
    templates: renderTemplates,
    analytics: renderAnalytics,
    settings: renderSettings,
  };
  viewRoot.innerHTML = views[state.view]();
  bindViewEvents();
  mountIcons(viewRoot);
}

function metricCard(label, value, trend, iconName, tone = "") {
  return `
    <article class="metric-card">
      <div>
        <span>${label}</span>
        <strong>${value}</strong>
        <small class="trend">${trend}</small>
      </div>
      <div class="metric-icon ${tone}" data-icon="${iconName}"></div>
    </article>
  `;
}

function renderDashboard() {
  const roleCopy = {
    hr: ["全公司交接完成率", "91%", "较上月 +6.4%", "进行中任务", "26"],
    manager: ["本部门完成率", "88%", "核心项目无遗漏", "进行中任务", "7"],
    employee: ["本人交接进度", "74%", "剩余 5 天", "待完善条目", "3"],
    receiver: ["待接收确认", "4", "2 个核心项目", "已确认文件", "31"],
  }[state.role];

  return `
    <section class="grid cols-4">
      ${metricCard(roleCopy[0], roleCopy[1], roleCopy[2], "checkCircle", "ok")}
      ${metricCard(roleCopy[3], roleCopy[4], "本周新增 8 个", "fileText")}
      ${metricCard("本周完成", "12", "平均周期 4.6 天", "archive", "ok")}
      ${metricCard("逾期预警", "3", "需今日处理", "clock", "danger")}
    </section>

    <section class="section-grid">
      <div class="panel">
        <div class="panel-head">
          <h2>待办事项</h2>
          <div class="toolbar">
            <button class="button primary" type="button" data-action="new-task"><span data-icon="plus"></span>发起交接</button>
            <button class="button" type="button" data-action="import-template"><span data-icon="upload"></span>导入模板</button>
          </div>
        </div>
        <ul class="todo-list">
          ${tasks
            .map(
              (task) => `
              <li class="todo-item">
                <div>
                  <div class="task-title">${task.name} / ${task.role} <small>${task.id}</small></div>
                  <small class="table-note task-meta">${task.dept} · 发起 ${task.initiated} · 截止 ${task.due} · 接收人 ${task.receiver}</small>
                </div>
                <div style="width: 170px">
                  <div class="progress" aria-label="进度 ${task.progress}%"><span style="width:${task.progress}%"></span></div>
                  <small class="table-note">${task.progress}% · ${task.risk}</small>
                </div>
                <span class="status ${statusClass(task.status)}">${task.status}</span>
              </li>
            `
            )
            .join("")}
        </ul>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2>交接进度概览</h2>
          <button class="button ghost" type="button" data-action="go-analytics">查看统计</button>
        </div>
        <div class="bar-chart">
          ${[
            ["解决方案部", 86],
            ["产品中心", 73],
            ["研发中心", 91],
            ["客户成功部", 79],
            ["财务部", 96],
          ]
            .map(
              ([name, value]) => `
              <div class="bar-row">
                <span>${name}</span>
                <div class="bar"><span style="width:${value}%"></span></div>
                <strong>${value}%</strong>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="panel" style="margin-top:16px">
      <div class="panel-head">
        <h2>流程闭环</h2>
        <span class="status info">轻量化单级审批</span>
      </div>
      <div class="flow-map">
        ${["任务发起", "清单确认", "材料填报", "单级审批", "接收确认", "归档证明"]
          .map(
            (step, index) => `
            <div class="flow-step ${index < 4 ? "active" : ""}">
              <strong>${index + 1}. ${step}</strong>
              <small class="table-note">${["选择模板并指派角色", "自动生成结构化清单", "实时校验缺失材料", "通过或驳回补正", "接收人核对确认", "封存并出具 PDF"][index]}</small>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    <section class="section-grid">
      <div class="table-wrap">
        <table>
          <thead><tr><th>交接任务</th><th>部门</th><th>发起日期</th><th>截止日期</th><th>审批人</th><th>进度</th><th>状态</th></tr></thead>
          <tbody>
            ${tasks
              .map(
                (task) => `
                <tr data-row-task="${task.id}">
                  <td><strong>${task.name}</strong><div class="table-note">${task.role}</div></td>
                  <td>${task.dept}</td>
                  <td>${task.initiated}</td>
                  <td>${task.due}</td>
                  <td>${task.approver}</td>
                  <td><div class="progress"><span style="width:${task.progress}%"></span></div></td>
                  <td><span class="status ${statusClass(task.status)}">${task.status}</span></td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div class="panel">
        <h2>近期通知</h2>
        <ul class="notice-list">
          <li class="notice-item"><div><strong>王琪交接已逾期</strong><span class="table-note">系统已提醒交接人、负责人和 HR</span></div><span class="status danger">逾期</span></li>
          <li class="notice-item"><div><strong>赵宁提交审批</strong><span class="table-note">客户档案与续约节点待核对</span></div><span class="status warn">审批中</span></li>
          <li class="notice-item"><div><strong>李然交接包已通过</strong><span class="table-note">等待许舟完成接收确认</span></div><span class="status ok">通过</span></li>
        </ul>
      </div>
    </section>
  `;
}

function groupedItems() {
  return handoverItems.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});
}

function renderHandover() {
  const active = handoverItems.find((item) => item.id === state.activeItemId) || handoverItems[0];
  const missing = getMissingFields(active);
  const groups = groupedItems();
  return `
    <section class="detail-shell">
      <div class="detail-top">
        <div>
          <div class="panel-head">
            <h2>张明离职交接任务</h2>
            <span class="status ${state.submitted && missing.length ? "danger" : "warn"}">${state.submitted && missing.length ? `共 ${missing.length} 项待完善` : "填报中"}</span>
          </div>
          <div class="progress"><span style="width:74%"></span></div>
          <div class="detail-meta">
            <span>岗位：高级项目经理</span>
            <span>部门：解决方案部</span>
            <span>接收人：陈悦</span>
            <span>审批人：周远</span>
            <span>发起日期：2026-06-18</span>
            <span>截止日期：2026-06-28</span>
          </div>
        </div>
        <div class="toolbar">
          <button class="button" type="button" data-action="export-list"><span data-icon="download"></span>导出清单</button>
          <button class="button primary" type="button" data-action="submit-approval"><span data-icon="send"></span>提交审批</button>
        </div>
      </div>

      <div class="detail-body">
        <aside class="detail-nav">
          ${Object.entries(groups)
            .map(([category, items]) => {
              const done = items.filter((item) => ["已通过", "待审核"].includes(item.status)).length;
              return `
                <div class="category">
                  <div class="category-head"><span>${category}</span><small>${done}/${items.length}</small></div>
                  <div class="category-list">
                    ${items
                      .map(
                        (item) => `
                        <button class="category-item ${active.id === item.id ? "active" : ""}" type="button" data-item-id="${item.id}">
                          <span>${item.name}</span>
                          <span class="status ${statusClass(item.status)}">${item.status}</span>
                        </button>
                      `
                      )
                      .join("")}
                  </div>
                </div>
              `;
            })
            .join("")}
        </aside>

        <div class="detail-content">
          <div class="item-toolbar">
            <div>
              <h2>${active.name}</h2>
              <span class="tag ${active.importance}">${importanceLabel(active.importance)}</span>
              <span class="status ${statusClass(active.status)}">${active.status}</span>
            <span class="table-note">负责人 ${active.owner} · 发起 2026-06-18 · 更新 ${active.updated}</span>
            </div>
            <input class="filter-input" type="search" placeholder="筛选字段、文件、审批记录" />
          </div>

          <div class="item-main">
            <div class="grid cols-2">
              <div class="panel">
                <div class="panel-head">
                  <h3>结构化字段</h3>
                  <span class="status ${missing.length ? "danger" : "ok"}">${missing.length ? `${missing.length} 项缺失` : "校验通过"}</span>
                </div>
                ${renderFields(active, missing)}
              </div>

              <div class="panel">
                <div class="panel-head">
                  <h3>文件资产</h3>
                  <button class="button" type="button" data-action="mock-upload"><span data-icon="upload"></span>批量上传</button>
                </div>
                <div class="upload-zone">
                  <div>
                    <strong>拖拽文件或文件夹到此处</strong>
                    <span>支持 Word / Excel / PPT / PDF / 图片 / 压缩包 / 代码文件</span>
                  </div>
                </div>
                <ul class="file-list" style="margin-top:14px">
                  ${
                    active.files.length
                      ? active.files
                          .map(
                            (file, index) => `
                            <li class="file-item">
                              <div><strong>${file}</strong><span class="table-note">版本 V${index + 1}.0 · 已加水印 · 可预览</span></div>
                              <div class="toolbar">
                                <button class="icon-button" type="button" aria-label="预览 ${file}" data-action="preview"><span data-icon="eye"></span></button>
                                <button class="icon-button" type="button" aria-label="下载 ${file}" data-action="download"><span data-icon="download"></span></button>
                              </div>
                            </li>
                          `
                          )
                          .join("")
                      : '<li class="empty-state">暂无文件，提交前至少上传 1 份核心材料</li>'
                  }
                </ul>
              </div>
            </div>

            <div class="grid cols-2" style="margin-top:16px">
              <div class="panel">
                <h3>审批记录</h3>
                <ul class="timeline">
                  <li><strong>系统自动校验</strong><div class="table-note">发现 ${missing.length} 项缺失字段</div><small>2026-06-22 09:22</small></li>
                  <li><strong>交接人保存草稿</strong><div class="table-note">更新文件版本与下一步计划</div><small>2026-06-21 16:42</small></li>
                  <li><strong>任务创建</strong><div class="table-note">周远创建任务并指派陈悦接收</div><small>2026-06-18 10:05</small></li>
                </ul>
              </div>
              <div class="panel">
                <h3>校验说明</h3>
                <ul class="notice-list">
                  ${active.comments.map((comment) => `<li class="notice-item"><span>${comment}</span></li>`).join("")}
                  <li class="notice-item"><span>归档后内容不可修改，仅支持授权查阅与下载留痕。</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bottom-bar">
            <button class="button" type="button" data-action="save-draft"><span data-icon="save"></span>保存草稿</button>
            <button class="button primary" type="button" data-action="submit-approval"><span data-icon="send"></span>提交审批</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function getMissingFields(item) {
  const required = ["projectName", "projectNo", "contact", "plan"];
  return required.filter((key) => !String(item.fields[key] || "").trim());
}

function renderFields(item, missing) {
  const fields = [
    ["projectName", "项目名称", "请输入项目或事项名称", true],
    ["projectNo", "项目编号", "核心项目需关联项目编号", true],
    ["projectStatus", "项目状态", "请选择当前状态", true],
    ["owner", "负责人", "请选择负责人", true],
    ["contact", "对接人", "填写客户或内部对接人", true],
    ["plan", "下一步计划", "说明后续动作、时间与责任人", true, "textarea"],
    ["issue", "历史问题记录", "列出风险、遗留问题与处理建议", false, "textarea"],
  ];
  return `<div class="form-grid">
    ${fields
      .map(([key, label, hint, required, type]) => {
        const value = item.fields[key] || "";
        const error = state.submitted && missing.includes(key);
        return `
          <div class="field ${type === "textarea" ? "full" : ""} ${error ? "error" : ""}">
            <label class="${required ? "required" : ""}" for="${key}">${label}</label>
            ${
              type === "textarea"
                ? `<textarea id="${key}" data-field-key="${key}" placeholder="${hint}">${escapeHtml(value)}</textarea>`
                : `<input id="${key}" data-field-key="${key}" type="text" value="${escapeHtml(value)}" placeholder="${hint}" />`
            }
            <span class="field-hint">${error ? `${label}为必填项` : hint}</span>
          </div>
        `;
      })
      .join("")}
  </div>`;
}

function renderApproval() {
  const tabs = ["pending", "done", "mine"];
  const names = { pending: "待我审批", done: "我已审批", mine: "我发起的" };
  return `
    <section class="panel">
      <div class="panel-head">
        <h2>审批中心</h2>
        <div class="toolbar">
          <div class="segmented">
            ${tabs.map((tab) => `<button class="${state.approvalTab === tab ? "active" : ""}" type="button" data-approval-tab="${tab}">${names[tab]}</button>`).join("")}
          </div>
          <button class="button primary" type="button" data-action="batch-pass"><span data-icon="checkCircle"></span>批量通过</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>审批单</th><th>所属部门</th><th>当前状态</th><th>发起日期</th><th>截止日期</th><th>材料完整度</th><th>操作</th></tr></thead>
          <tbody>
            ${approvalRows
              .map(
                (row) => `
                <tr>
                  <td><strong>${row.title}</strong><div class="table-note">${row.id}</div></td>
                  <td>${row.dept}</td>
                  <td><span class="status ${statusClass(row.status)}">${row.status}</span></td>
                  <td>${row.initiated}</td>
                  <td>${row.due}</td>
                  <td><div class="progress"><span style="width:${row.progress}%"></span></div></td>
                  <td><button class="button" type="button" data-action="open-approval" data-approval-id="${row.id}"><span data-icon="eye"></span>查看</button></td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderArchive() {
  const query = state.archiveQuery.trim();
  const rows = archives.filter((row) => row.join("").includes(query));
  return `
    <section class="panel">
      <div class="panel-head">
        <h2>档案管理</h2>
        <div class="toolbar">
          <input class="filter-input" id="archiveSearch" type="search" value="${state.archiveQuery}" placeholder="检索档案编号、姓名、部门" />
          <button class="button" type="button" data-action="export-report"><span data-icon="download"></span>导出审计报表</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>档案编号</th><th>姓名</th><th>部门</th><th>归档时间</th><th>保留期限</th><th>状态</th><th>操作</th></tr></thead>
          <tbody>
            ${rows
              .map(
                ([no, name, dept, date, keep, status]) => `
                <tr>
                  <td><strong>${no}</strong></td>
                  <td>${name}</td>
                  <td>${dept}</td>
                  <td>${date}</td>
                  <td>${keep}</td>
                  <td><span class="status ${statusClass(status)}">${status}</span></td>
                  <td><button class="button" type="button" data-action="open-archive"><span data-icon="eye"></span>详情</button></td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>

    <section class="grid cols-3" style="margin-top:16px">
      <div class="panel"><h3>封存策略</h3><p class="table-note">普通岗位保留 2 年，核心岗位保留 5 年，HR 可单独延长留存周期。</p></div>
      <div class="panel"><h3>访问控制</h3><p class="table-note">默认 HR、部门负责人和对应接收人可查阅；额外授权均记录操作日志。</p></div>
      <div class="panel"><h3>到期处置</h3><p class="table-note">到期前 30 天自动提醒，可延长、销毁或转为永久保存。</p></div>
    </section>
  `;
}

function renderTemplates() {
  return `
    <section class="panel">
      <div class="panel-head">
        <h2>交接模板库</h2>
        <div class="toolbar">
          <button class="button primary" type="button" data-action="new-template"><span data-icon="plus"></span>新建模板</button>
          <button class="button" type="button" data-action="version"><span data-icon="layers"></span>版本管理</button>
        </div>
      </div>
      <div class="grid cols-2">
        ${templates
          .map(
            (template, index) => `
            <article class="template-item">
              <div>
                <h3>${template.name}</h3>
                <p class="table-note">${template.desc}</p>
                <span class="tag medium">${template.version}</span>
                <span class="tag low">${template.required}</span>
                <span class="tag">${template.scope}</span>
              </div>
              <button class="button" type="button" data-action="use-template" data-template-index="${index}">引用</button>
            </article>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderAnalytics() {
  return `
    <section class="grid cols-4">
      ${metricCard("交接完成率", "91%", "目标 95%", "checkCircle", "ok")}
      ${metricCard("平均交接周期", "4.6 天", "较上月 -0.8 天", "clock")}
      ${metricCard("逾期率", "6.8%", "需重点关注", "barChart", "danger")}
      ${metricCard("驳回补正率", "12%", "高频原因为资料缺失", "fileText", "warn")}
    </section>

    <section class="section-grid">
      <div class="panel">
        <div class="panel-head">
          <h2>部门效率对比</h2>
          <button class="button" type="button" data-action="export-report"><span data-icon="download"></span>导出报表</button>
        </div>
        <div class="bar-chart">
          ${[
            ["财务部", 96],
            ["研发中心", 91],
            ["解决方案部", 86],
            ["客户成功部", 79],
            ["产品中心", 73],
          ]
            .map(
              ([name, value]) => `
                <div class="bar-row">
                  <span>${name}</span>
                  <div class="bar"><span style="width:${value}%"></span></div>
                  <strong>${value}%</strong>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="panel">
        <h2>风险分析</h2>
        <div class="audit-grid">
          <div class="mini-stat"><strong>37%</strong><span class="table-note">核心岗位交接占比</span></div>
          <div class="mini-stat"><strong>3</strong><span class="table-note">逾期 TOP 部门</span></div>
          <div class="mini-stat"><strong>42%</strong><span class="table-note">驳回原因为文件缺失</span></div>
          <div class="mini-stat"><strong>19</strong><span class="table-note">即将到期档案</span></div>
        </div>
      </div>
    </section>
  `;
}

function renderSettings() {
  return `
    <section class="grid cols-3">
      <div class="panel">
        <h2>组织架构与权限</h2>
        <p class="table-note">支持部门、人员、岗位批量导入；按功能模块与操作按钮配置角色权限。</p>
        <button class="button primary" type="button" data-action="configure">配置权限</button>
      </div>
      <div class="panel">
        <h2>文件参数</h2>
        <p class="table-note">单文件上限 500 MB，支持断点续传，存储空间阈值 80% 自动预警。</p>
        <button class="button" type="button" data-action="configure">调整参数</button>
      </div>
      <div class="panel">
        <h2>通知规则</h2>
        <p class="table-note">站内信、邮箱、短信可按节点开启；逾期和归档支持多渠道提醒。</p>
        <button class="button" type="button" data-action="configure">设置通知</button>
      </div>
    </section>

    <section class="panel" style="margin-top:16px">
      <div class="panel-head">
        <h2>操作日志</h2>
        <span class="status info">不可篡改</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>时间</th><th>操作人</th><th>操作类型</th><th>对象</th><th>结果</th></tr></thead>
          <tbody>
            ${auditLogs
              .map(
                ([time, actor, type, target, result]) => `
                <tr>
                  <td>${time}</td>
                  <td>${actor}</td>
                  <td>${type}</td>
                  <td>${target}</td>
                  <td><span class="status ${statusClass(result)}">${result}</span></td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function showModal(title, body, actions) {
  const backdrop = document.querySelector("#modalBackdrop");
  backdrop.classList.add("show");
  backdrop.setAttribute("aria-hidden", "false");
  const node = document.createElement("div");
  node.className = "modal";
  node.innerHTML = `
    <div class="panel-head">
      <h2>${title}</h2>
      <button class="icon-button" type="button" aria-label="关闭弹窗" data-modal-close><span data-icon="x"></span></button>
    </div>
    <div>${body}</div>
    <div class="bottom-bar" style="padding:16px 0 0;border-top:0">${actions}</div>
  `;
  document.body.appendChild(node);
  mountIcons(node);
  const close = () => {
    node.remove();
    backdrop.classList.remove("show");
    backdrop.setAttribute("aria-hidden", "true");
  };
  node.querySelectorAll("[data-modal-close]").forEach((button) => {
    button.addEventListener("click", close);
  });
  backdrop.addEventListener("click", close, { once: true });
  node.querySelectorAll("[data-modal-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const event = new CustomEvent("modal-action", {
        detail: {
          action: button.dataset.modalAction,
          modal: node,
          close,
        },
      });
      node.dispatchEvent(event);
      if (!event.defaultPrevented) {
        toast(button.dataset.modalAction);
        close();
      }
    });
  });
  return node;
}

function bindViewEvents() {
  viewRoot.querySelectorAll("[data-item-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeItemId = button.dataset.itemId;
      state.submitted = false;
      render();
    });
  });

  viewRoot.querySelectorAll("[data-approval-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.approvalTab = button.dataset.approvalTab;
      render();
    });
  });

  const archiveSearch = viewRoot.querySelector("#archiveSearch");
  if (archiveSearch) {
    archiveSearch.addEventListener("input", (event) => {
      state.archiveQuery = event.target.value;
      render();
    });
  }

  viewRoot.querySelectorAll("[data-field-key]").forEach((field) => {
    field.addEventListener("input", () => {
      const active = handoverItems.find((item) => item.id === state.activeItemId) || handoverItems[0];
      active.fields[field.dataset.fieldKey] = field.value;
      active.updated = nowText();
      active.status = getMissingFields(active).length ? "填写中" : "待审核";
      active.progress = calculateItemProgress(active);
      state.submitted = false;
      saveAppData();
    });
  });

  viewRoot.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => handleAction(button.dataset.action, button));
  });
}

function calculateItemProgress(item) {
  const required = ["projectName", "projectNo", "projectStatus", "owner", "contact", "plan"];
  const completed = required.filter((key) => String(item.fields[key] || "").trim()).length;
  const fileScore = item.files.length ? 1 : 0;
  return Math.round(((completed + fileScore) / (required.length + 1)) * 100);
}

function updateTaskProgressFromItems() {
  const average = Math.round(handoverItems.reduce((sum, item) => sum + calculateItemProgress(item), 0) / handoverItems.length);
  const task = tasks.find((item) => item.id === "T202606-018");
  if (task) {
    task.progress = average;
    task.status = average === 100 ? "待审核" : "填报中";
  }
}

function handleAction(action, trigger) {
  if (action === "go-analytics") {
    setView("analytics");
    return;
  }
  if (action === "submit-approval") {
    state.submitted = true;
    const active = handoverItems.find((item) => item.id === state.activeItemId) || handoverItems[0];
    const missing = getMissingFields(active);
    if (missing.length) {
      render();
      toast(`提交失败：还有 ${missing.length} 项必填内容待完善`);
    } else {
      active.status = "待审核";
      active.updated = nowText();
      const task = tasks.find((item) => item.id === "T202606-018");
      if (task) {
        task.status = "审批中";
        task.progress = Math.max(task.progress, 92);
      }
      const approval = approvalRows.find((row) => row.id === "A-239");
      if (approval) {
        approval.status = "审批中";
        approval.progress = Math.max(approval.progress, 92);
      }
      addAudit("提交审批", active.name, "成功", "张明");
      saveAppData();
      render();
      toast("已提交审批，审批人将收到站内信与邮件提醒");
    }
    return;
  }
  if (action === "open-approval") {
    const approvalId = trigger?.dataset.approvalId || "A-239";
    const approval = approvalRows.find((row) => row.id === approvalId) || approvalRows[0];
    const modal = showModal(
      "审批详情",
      `<p class="table-note">审批人可查看全部交接内容、文件版本与操作记录。驳回时必须填写原因并指定补正条目。</p>
       <div class="mini-stat" style="margin-top:12px"><strong>${approval.title}</strong><span class="table-note">发起 ${approval.initiated} · 截止 ${approval.due} · 完整度 ${approval.progress}%</span></div>
       <textarea style="width:100%;min-height:96px;margin-top:12px;padding:10px" placeholder="填写审批意见"></textarea>`,
      `<button class="button danger" type="button" data-modal-action="reject-approval">驳回</button>
       <button class="button primary" type="button" data-modal-action="pass-approval">通过</button>`
    );
    modal.addEventListener("modal-action", (event) => {
      event.preventDefault();
      const comment = modal.querySelector("textarea")?.value.trim() || "审批人已处理";
      if (event.detail.action === "pass-approval") {
        approval.status = "已通过";
        approval.progress = 100;
        const task = tasks.find((item) => approval.title.includes(item.name));
        if (task) {
          task.status = "待接收确认";
          task.progress = 100;
        }
        addAudit("审批通过", approval.title, "成功");
        toast("审批已通过，进入接收确认环节");
      }
      if (event.detail.action === "reject-approval") {
        approval.status = "待补正";
        const task = tasks.find((item) => approval.title.includes(item.name));
        if (task) task.status = "待补正";
        addAudit("驳回补正", approval.title, comment);
        toast("已驳回补正，系统将通知交接人");
      }
      saveAppData();
      event.detail.close();
      render();
    });
    return;
  }
  if (action === "open-archive") {
    showModal(
      "档案详情",
      `<div class="grid cols-2">
        <div class="mini-stat"><strong>ARC-2026-0008</strong><span class="table-note">唯一档案编号</span></div>
        <div class="mini-stat"><strong>5 年</strong><span class="table-note">保留期限</span></div>
       </div>
       <ul class="timeline" style="margin-top:16px">
        <li><strong>归档封存</strong><div class="table-note">交接包不可修改，仅支持授权查阅</div><small>2026-06-18 17:30</small></li>
        <li><strong>接收确认</strong><div class="table-note">接收人确认文件有效</div><small>2026-06-18 16:44</small></li>
        <li><strong>审批通过</strong><div class="table-note">部门负责人完成单级审批</div><small>2026-06-18 14:10</small></li>
       </ul>`,
      `<button class="button" type="button" data-modal-action="已开通档案查阅权限">授权查阅</button>
       <button class="button primary" type="button" data-modal-action="已下载离职交接完成证明书">下载证明</button>`
    );
    return;
  }
  if (action === "new-task") {
    const modal = showModal(
      "发起交接任务",
      `<div class="form-grid">
        <div class="field"><label class="required" for="newName">员工姓名</label><input id="newName" value="孙航" /></div>
        <div class="field"><label class="required" for="newDept">部门</label><input id="newDept" value="市场部" /></div>
        <div class="field"><label class="required" for="newRole">岗位</label><input id="newRole" value="市场运营经理" /></div>
        <div class="field"><label class="required" for="newReceiver">接收人</label><input id="newReceiver" value="唐青" /></div>
        <div class="field"><label class="required" for="newApprover">审批人</label><input id="newApprover" value="林岚" /></div>
        <div class="field"><label class="required" for="newDue">截止日期</label><input id="newDue" type="date" value="2026-06-30" /></div>
      </div>
      <p class="table-note" style="margin-top:12px">发起日期将自动记录为今天，任务创建后会出现在待办和任务列表中。</p>`,
      `<button class="button" type="button" data-modal-close>取消</button>
       <button class="button primary" type="button" data-modal-action="create-task">创建任务</button>`
    );
    modal.addEventListener("modal-action", (event) => {
      event.preventDefault();
      const getValue = (id) => modal.querySelector(`#${id}`)?.value.trim();
      const name = getValue("newName");
      const dept = getValue("newDept");
      const role = getValue("newRole");
      const receiver = getValue("newReceiver");
      const approver = getValue("newApprover");
      const due = getValue("newDue");
      if (!name || !dept || !role || !receiver || !approver || !due) {
        toast("请补全任务创建必填项");
        return;
      }
      const task = {
        id: `T${today().replaceAll("-", "")}-${String(tasks.length + 1).padStart(3, "0")}`,
        name,
        dept,
        role,
        receiver,
        approver,
        initiated: today(),
        due,
        progress: 0,
        status: "填报中",
        risk: "新建任务",
        overdue: false,
      };
      tasks.unshift(task);
      addAudit("发起交接", `${name} / ${role}`);
      saveAppData();
      event.detail.close();
      render();
      toast("交接任务已创建");
    });
    return;
  }
  if (action === "mock-upload") {
    const active = handoverItems.find((item) => item.id === state.activeItemId) || handoverItems[0];
    const nextFile = `${active.name}-补充材料-${active.files.length + 1}.pdf`;
    active.files.push(nextFile);
    active.updated = nowText();
    active.progress = calculateItemProgress(active);
    active.comments.unshift(`已上传 ${nextFile}`);
    updateTaskProgressFromItems();
    addAudit("上传文件", nextFile, "成功", active.owner);
    saveAppData();
    render();
    toast("文件已上传并保留版本记录");
    return;
  }
  if (action === "save-draft") {
    const active = handoverItems.find((item) => item.id === state.activeItemId) || handoverItems[0];
    active.updated = nowText();
    active.progress = calculateItemProgress(active);
    updateTaskProgressFromItems();
    addAudit("保存草稿", active.name, "成功", active.owner);
    saveAppData();
    render();
    toast("草稿已保存到本地");
    return;
  }
  if (action === "batch-pass") {
    approvalRows.forEach((row) => {
      if (["审批中", "待确认"].includes(row.status)) {
        row.status = "已通过";
        row.progress = 100;
      }
    });
    addAudit("批量审批", "审批中心任务", "成功");
    saveAppData();
    render();
    toast("已批量通过可审批任务");
    return;
  }
  if (action === "new-template") {
    const modal = showModal(
      "新建交接模板",
      `<div class="form-grid">
        <div class="field"><label class="required" for="tplName">模板名称</label><input id="tplName" value="销售岗位交接模板" /></div>
        <div class="field"><label class="required" for="tplScope">适用范围</label><input id="tplScope" value="销售部" /></div>
        <div class="field full"><label class="required" for="tplDesc">模板说明</label><textarea id="tplDesc">客户清单、商机阶段、合同进度、回款风险、竞品信息</textarea></div>
      </div>`,
      `<button class="button" type="button" data-modal-close>取消</button>
       <button class="button primary" type="button" data-modal-action="create-template">保存模板</button>`
    );
    modal.addEventListener("modal-action", (event) => {
      event.preventDefault();
      const name = modal.querySelector("#tplName")?.value.trim();
      const scope = modal.querySelector("#tplScope")?.value.trim();
      const desc = modal.querySelector("#tplDesc")?.value.trim();
      if (!name || !scope || !desc) {
        toast("请补全模板必填项");
        return;
      }
      templates.unshift({
        name,
        desc,
        version: "V1",
        required: "10 个必填字段",
        scope,
      });
      addAudit("新建模板", name);
      saveAppData();
      event.detail.close();
      render();
      toast("模板已保存到模板库");
    });
    return;
  }
  if (action === "use-template") {
    const index = Number(trigger?.dataset.templateIndex || 0);
    const template = templates[index] || templates[0];
    tasks.unshift({
      id: `T${today().replaceAll("-", "")}-${String(tasks.length + 1).padStart(3, "0")}`,
      name: "待填写员工",
      dept: template.scope.replace("HR 全局", "未指定部门"),
      role: template.name.replace("交接模板", ""),
      receiver: "待指派",
      approver: "林岚",
      initiated: today(),
      due: today(),
      progress: 0,
      status: "填报中",
      risk: "模板引用",
      overdue: false,
    });
    addAudit("引用模板", template.name);
    saveAppData();
    render();
    toast("模板已引用为新交接任务");
    return;
  }
  if (["export-list", "export-report", "download", "configure", "import-template", "version", "preview"].includes(action)) {
    const messages = {
      "import-template": "模板导入校验通过",
      "export-list": "交接清单已导出",
      preview: "正在打开带水印在线预览",
      download: "下载操作已写入审计日志",
      "export-report": "审计报表已生成",
      version: "已打开模板版本记录",
      configure: "配置已保存",
    };
    const auditType = {
      "import-template": "导入模板",
      "export-list": "导出清单",
      preview: "在线预览",
      download: "下载文件",
      "export-report": "导出报表",
      version: "查看模板版本",
      configure: "保存配置",
    }[action];
    addAudit(auditType, state.view === "handover" ? "当前交接任务" : pageTitle.textContent);
    toast(messages[action]);
    return;
  }
  const messages = {
    "batch-pass": "已批量通过选中的审批任务",
  };
  toast(messages[action] || "操作已完成");
}

roleSwitch.addEventListener("change", (event) => {
  state.role = event.target.value;
  toast(`已切换到${roles[state.role]}视角`);
  render();
});

globalSearch.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    toast(`已搜索：${globalSearch.value || "全部内容"}`);
  }
});

mountIcons();
render();
