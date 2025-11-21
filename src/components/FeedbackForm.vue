<template>
  <div class="feedback-section">
    <!-- 背景装饰圆点 -->
    <div class="background-dots">
      <img src="../assets/Ellipse 7.svg" class="dot dot-7" alt="" />
      <img src="../assets/Ellipse 8.svg" class="dot dot-8" alt="" />
      <img src="../assets/Ellipse 9.svg" class="dot dot-9" alt="" />
      <img src="../assets/Ellipse 10.svg" class="dot dot-10" alt="" />
      <img src="../assets/Ellipse 11.svg" class="dot dot-11" alt="" />
      <img src="../assets/Ellipse 12.svg" class="dot dot-12" alt="" />
      <img src="../assets/Ellipse 13.svg" class="dot dot-13" alt="" />
      <img src="../assets/Ellipse 14.svg" class="dot dot-14" alt="" />
      <img src="../assets/Ellipse 15.svg" class="dot dot-15" alt="" />
    </div>

    <!-- 头部标题 -->
    <div class="section-header">
      <div class="decorative-line line-left"></div>
      <h2 class="title">
        Enter your email to get early access to <br />
        our beta testing when we launch!
      </h2>
      <div class="decorative-line line-right"></div>
    </div>

    <form @submit.prevent="handleSubmit" class="feedback-form">
      <!-- 邮箱输入区域 -->
      <div class="form-group email-group">
        <div class="input-pill">
          <label for="email" class="email-label">Email</label>
          <input 
            type="email" 
            id="email" 
            v-model="formData.email" 
            placeholder="your@email.com" 
            required
          >
        </div>
      </div>

      <!-- 反馈输入区域 -->
      <div class="form-group feedback-group">
        <div class="feedback-header">
          <span class="optional-badge">Optional</span>
          <label for="feedback" class="feedback-label">Anything you'd love this product to do? Tell us here.</label>
        </div>
        <textarea 
          id="feedback" 
          v-model="formData.content" 
          rows="4"
          placeholder="Share your thoughts..."
        ></textarea>
      </div>

      <!-- 提交按钮 -->
      <button type="submit">Get Notified</button>
    </form>

    <!-- 
    <footer class="form-footer">
      <div class="copyright">© 2025 elevate360. All Rights Reserved.</div>
      <div class="social">
        <span>Follow us on:</span>
        <a href="#" class="social-icon">
          <img src="../assets/facebook-logo.svg" alt="Facebook" />
        </a>
      </div>
    </footer>
    底部 Footer -->
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import { useToast } from "vue-toastification"
import { createFeedbackAPI } from '../apis/createFeedback'
import { usePostHog } from '../composables/usePostHog' // 导入 PostHog

// 获取 PostHog 实例
const { posthog } = usePostHog()

// 获取 toast 消息提示实例
const toast = useToast()
// 定义一个变量来存定时器 ID,用于清除定时器
let timerId = null
//表单数据
const formData = ref({
  email: '',
  content: '',
  device: ''
})
//获取设备类型
const userAgent = navigator.userAgent.toLocaleLowerCase()
const isMobile = /mobile|android|iphone|ipad|phone/i.test(userAgent)
formData.value.device = isMobile ? 'mobile' : 'pc'

const handleSubmit = () => {
  // 要在控制台打印的数据
  const logData = {
    email: formData.value.email,
    timestamp: new Date().toLocaleString(),
    device: formData.value.device,
    content: formData.value.content
  }
  // 打印到控制台
  console.log('=== 新的反馈提交 ===')
  console.log('邮箱:', logData.email)
  console.log('提交时间:', logData.timestamp)
  console.log('设备类型:', logData.device)
  console.log('反馈意见:', logData.content)
  console.log('==================')

  //发送请求发数据
  const sendFormdata = async (obj) => {
    try {
      const res = await createFeedbackAPI(obj)
      console.log(res)
      
      if (res.status === 201) {
        // 使用 Toast 消息提示 提交成功
        toast.success("Thank you! We've received your email.")
        
        // ✅提交成功后，同步发送事件到 PostHog
        posthog.capture('feedback_submitted', {
          email: formData.value.email,
          feedback_content: formData.value.content,
          device_type: formData.value.device,
          has_feedback: !!formData.value.content, // 是否填写了反馈
          feedback_length: formData.value.content.length // 反馈内容长度
        })
        // 可选：关联用户邮箱（用于用户识别）
        posthog.identify(formData.value.email, {
          email: formData.value.email,
          last_feedback_time: new Date().toISOString()
        })
        
      } else {
        toast.warning("提交失败，请检查网络")
        // ✅ 提交失败时也可以追踪，同步发送事件到 PostHog
        posthog.capture('feedback_submit_failed', {
          email: formData.value.email,
          device_type: formData.value.device,
          error_status: res.status
        })
      }
    } catch (error) {
      toast.warning("提交失败，请检查网络")
      
      // ✅ 捕获错误
      posthog.capture('feedback_submit_error', {
        email: formData.value.email,
        device_type: formData.value.device,
        error_message: error.message
      })
    }
  }
  
  sendFormdata(formData.value)

  //如果之前有定时器在跑，先清除它
  if (timerId) clearTimeout(timerId)
  // 重置表单
  timerId = setTimeout(() => {
    formData.value = { email: '', content: '', device: formData.value.device }
    timerId = null
  }, 3000)
}

// 组件卸载时的生命周期钩子 清除定时器
onUnmounted(() => {
  if (timerId) {
    clearTimeout(timerId)
    timerId = null
  }
})
</script>

<style lang="scss" scoped>
.feedback-section {
  position: relative;
  max-width: 1440px; 
  margin: 0 auto;
  padding: 60px 20px 100px; /* Increased bottom padding to 100px */
  overflow: hidden; 
  font-family: 'Martel', serif;
}

.background-dots {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;

  .dot {
    position: absolute;
  }

  /* Approximate positions based on Figma */
  .dot-7 { top: 20%; left: 65%; width: 12px; }
  .dot-8 { top: 55%; left: 17%; width: 13px; }
  .dot-9 { top: 36%; left: 98%; width: 19px; }
  .dot-10 { top: 53%; left: 60%; width: 14px; }
  .dot-11 { top: 3%; left: 23%; width: 19px; }
  .dot-12 { top: 30%; left: 0%; width: 13px; }
  .dot-13 { top: 61%; left: 7%; width: 7px; }
  .dot-14 { top: 0%; left: 83%; width: 19px; }
  .dot-15 { top: 66%; left: 88%; width: 15px; }
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 40px;
  text-align: center;

  .title {
    font-family: 'Martel', serif;
    font-weight: 700;
    font-size: 40px; /* Adjusted for responsiveness, Figma is 52px */
    line-height: 1.3;
    color: #000;
    margin: 0 20px;
    letter-spacing: 0.05em;
  }

  .decorative-line {
    height: 3px;
    width: 60px;
    background-color: #B4EA7E; /* Green line */
    
    &.line-right {
      background-color: #B4EA7E; /* Grey line */
    }
  }
}

.feedback-form {
  max-width: 800px; /* Restrict width for better look */
  margin: 0 auto 60px;
  text-align: center;

  .form-group {
    margin-bottom: 30px;
  }

  .email-group {
    .input-pill {
      display: flex;
      align-items: center;
      background: rgba(255, 255, 255, 0.95);
      border: 2px solid rgba(0, 0, 0, 0.8);
      border-radius: 62.5px;
      padding: 15px 30px;
      transition: all 0.3s ease;

      &:focus-within {
        box-shadow: 0 0 0 4px rgba(180, 234, 126, 0.3);
        border-color: #000;
      }

      .email-label {
        font-family: 'Martel', serif;
        font-weight: 400;
        font-size: 24px;
        color: rgba(0, 0, 0, 0.9);
        margin-right: 20px;
        white-space: nowrap;
      }

      input {
        flex: 1;
        border: none;
        background: transparent;
        font-family: 'Martel', serif;
        font-weight: 300;
        font-size: 20px;
        color: #333;
        outline: none;
        width: 100%;

        &::placeholder {
          color: rgba(0, 0, 0, 0.5);
        }
      }
    }
  }

  .feedback-group {
    .feedback-header {
      display: flex;
      align-items: center;
      margin-bottom: 15px;
      flex-wrap: wrap;
      gap: 10px;
    }

    .optional-badge {
      background-color: #B4EA7E;
      color: #000;
      font-family: 'Martel', serif;
      font-size: 16px;
      padding: 4px 15px;
      border-radius: 45px;
      font-weight: 400;
    }

    .feedback-label {
      font-family: 'Martel', serif;
      font-weight: 300;
      font-size: 18px;
      color: #000;
    }

    textarea {
      width: 100%;
      padding: 20px;
      border: 2px solid rgba(0, 0, 0, 0.4);
      border-radius: 30px;
      font-size: 18px;
      font-family: 'Martel', serif;
      font-weight: 300;
      background-color: rgba(255, 255, 255, 0.95);
      resize: vertical;
      min-height: 150px;
      transition: all 0.2s;

      &:focus {
        outline: none;
        border-color: #B4EA7E;
        background-color: #fff;
        box-shadow: 0 0 0 4px rgba(180, 234, 126, 0.2);
      }

      &::placeholder {
        color: rgba(0, 0, 0, 0.5);
      }
    }
  }

  button {
    padding: 15px 80px;
    background-color: #B4EA7E;
    color: #000;
    border: none;
    border-radius: 45px;
    cursor: pointer;
    font-family: 'Martel', serif;
    font-weight: 400;
    font-size: 30px;
    line-height: 1.5;
    transition: transform 0.1s, opacity 0.2s;
    box-shadow: 0px 4px 10px rgba(0,0,0,0.1);

    &:hover {
      opacity: 0.9;
      transform: translateY(-2px);
    }

    &:active {
      transform: scale(0.98);
    }
  }
}

.form-footer {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding-top: 40px;
  font-family: 'Microsoft JhengHei UI', sans-serif;
  color: #000;
  font-size: 16px;

  .copyright {
    font-weight: 300;
  }

  .social {
    display: flex;
    align-items: center;
    gap: 10px;

    span {
      font-weight: 400;
    }

    .social-icon img {
      width: 30px;
      height: 30px;
      vertical-align: middle;
    }
  }
}

/* 移动端适配 */
@media (max-width: 768px) {
  .section-header {
    flex-direction: column;
    .decorative-line {
      display: none;
    }
    .title {
      font-size: 28px;
    }
  }

  .feedback-form {
    .email-group .input-pill {
      padding: 10px 20px;
      .email-label {
        font-size: 18px;
      }
      input {
        font-size: 16px;
      }
    }

    .feedback-group {
      .feedback-header {
        justify-content: flex-start;
      }
      .optional-badge {
        font-size: 14px;
      }
      .feedback-label {
        font-size: 16px;
      }
      textarea {
        padding: 15px;
      }
    }

    button {
      width: 100%;
      padding: 15px;
      font-size: 24px;
    }
  }

  .form-footer {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
}
</style>