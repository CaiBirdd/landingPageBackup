import posthog from 'posthog-js'

export function usePostHog() {
  posthog.init('phc_FrYqhNKgW7LuRGnIZEnOdoFMIAtMlXtyEtVa8BmChym', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2025-05-24',

     // ✅ 自动捕获用户交互（点击、表单提交、输入变化等）
     autocapture: true,  // 默认就是true，但明确声明更清晰
    
     // ✅ 自动捕获页面浏览（使用history API，适合单页应用）
     capture_pageview: 'history_change',  // 或者 true
     
     // ✅ 自动捕获页面离开事件
     capture_pageleave: true,
     
     // ✅ 启用会话录制（需要在项目设置中也开启）
     // disable_session_recording: false,  // 默认是false，即启用
  })
  
  return { posthog }
}