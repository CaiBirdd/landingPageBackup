<template>
  <div class="content-section">
    <!-- Struggles Section -->
    <div class="struggles-container">
      <div class="section-header">
        <div class="decorative-line"></div>
        <h2 class="title">Do you face any of these struggles before or<br>during your meetings?</h2>
        <div class="decorative-line"></div>
      </div>

      <div class="struggles-grid">
        <div class="struggle-item">
          <div class="dot"></div>
          <p>Not sure what to focus on before the meeting</p>
        </div>
        <div class="struggle-item">
          <div class="dot"></div>
          <p>Wasting time on unimportant details</p>
        </div>
        <div class="struggle-item">
          <div class="dot"></div>
          <p>Unsure how to respond to tough questions</p>
        </div>
        <div class="struggle-item">
          <div class="dot"></div>
          <p>Forgetting key details from past meetings</p>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div class="features-container-wrapper">
      <!-- Decorative Gradients (moved outside container to breakthrough) -->
      <div class="gradient-blob left-blob"></div>
      <div class="gradient-blob left-blob-2"></div>
      <div class="gradient-blob right-blob"></div>
      <div class="gradient-blob right-blob-2"></div>
      
      <div class="features-container">
        <div class="section-header">
          <div class="decorative-line"></div>
          <h2 class="title">Our product empowers you to:</h2>
          <div class="decorative-line"></div>
        </div>

        <div class="features-grid">
        <!-- Card 1 -->
        <div class="feature-card">
          <div class="image-wrapper">
            <img src="../assets/ImageWithFallback-1.png" alt="Strategy">
          </div>
          <p class="description">
            Generate personalized strategies based on participants, calendar events, and historical data, helping you <span class="highlight">predict key concerns and prepare effectively.</span>
          </p>
        </div>

        <!-- Card 2 -->
        <div class="feature-card">
          <div class="image-wrapper">
            <img src="../assets/ImageWithFallback-2.png" alt="Tracking">
          </div>
          <p class="description">
            Track participant profiles <span class="highlight">and in-meeting signals</span> like speaking ratio, emotions, hesitation, and pushback points.
          </p>
        </div>

        <!-- Card 3 -->
        <div class="feature-card">
          <div class="image-wrapper">
            <img src="../assets/ImageWithFallback-3.png" alt="Prediction">
          </div>
          <p class="description">
            Predict potential sharp questions and provide tailored response strategies to <span class="highlight">avoid being caught off guard.</span>
          </p>
        </div>

        <!-- Card 4 -->
        <div class="feature-card">
          <div class="image-wrapper">
            <img src="../assets/ImageWithFallback-4.png" alt="Speaking Strategy">
          </div>
          <p class="description">
            Get your speaking strategy ready in just 5 minutes before the meeting, <span class="highlight">saving you valuable time.</span>
          </p>
        </div>

        <!-- Card 5 -->
        <div class="feature-card">
          <div class="image-wrapper">
            <img src="../assets/ImageWithFallback-5.png" alt="Decisions">
          </div>
          <p class="description">
            Each meeting with the same participant improves your data, making <span class="highlight">decisions more precise over time.</span>
          </p>
        </div>

        <!-- Card 6 -->
        <div class="feature-card">
          <div class="image-wrapper">
            <img src="../assets/ImageWithFallback-6.png" alt="Summary">
          </div>
          <p class="description">
            Get a detailed post-meeting summary stored in your database, <span class="highlight">building a memory of past meetings.</span>
          </p>
        </div>
      </div>
    </div>
  </div>
  </div>
</template>

<style lang="scss" scoped>
.content-section {
  max-width: 1240px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: 'Martel', serif;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 60px;
  gap: 30px;
  text-align: center;

  .title {
    font-size: 36px;
    font-weight: 700;
    line-height: 1.5;
    color: #000;
    margin: 0;
  }

  .decorative-line {
    height: 3px;
    width: 80px;
    background-color: #B4EA7E;
  }
}

/* Struggles Section */
.struggles-container {
  background-color: #fff;
  border-radius: 40px;
  padding: 60px;
  margin-bottom: 60px;
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.05);

  .struggles-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 80px;
    row-gap: 40px;
    max-width: 1000px;
    margin: 0 auto;
  }

  .struggle-item {
    display: flex;
    align-items: flex-start;
    gap: 15px;

    .dot {
      width: 12px;
      height: 12px;
      background-color: #B4EA7E;
      border-radius: 50%;
      margin-top: 8px;
      flex-shrink: 0;
    }

    p {
      font-size: 21px;
      font-weight: 300;
      color: #000;
      margin: 0;
      line-height: 1.5;
    }
  }
}

.features-container-wrapper {
  position: relative;
  /* Ensure blobs can be positioned relative to this wrapper */
}

.gradient-blob {
    position: absolute;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    filter: blur(100px);
    z-index: 0;
    pointer-events: none;
    opacity: 0.7;
}

.left-blob {
    top: -10px;
    left: -150px;
    background: radial-gradient(circle, #ffe7ce 0%, rgba(255, 226, 195, 0) 80%);
}

.left-blob-2 {
    top: -50px;
    left: -130px;
    background: radial-gradient(circle, #a1ff67 0%, rgba(225, 249, 209, 0) 80%);
}

.right-blob {
    top: -150px;
    right: -100px;
    background: radial-gradient(circle, #c0e1ff 0%, rgba(192, 225, 255, 0) 80%);
}

.right-blob-2 {
    top: -100px;
    right: -50px;
    background: radial-gradient(circle, #e5c0ff 0%, rgba(192, 225, 255, 0) 80%);
}

/* Features Section */
.features-container {
  background-color: rgba(255, 255, 255, 0.3);
  border: 2px solid rgba(0, 0, 0, 0.08);
  border-radius: 40px;
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.06);
  padding: 60px 50px;
  position: relative;
  /* overflow: hidden; REMOVE THIS to allow blobs to show if inside, but since blobs are outside now, this is fine for inner content */
  z-index: 1; 

  .section-header, .features-grid {
    position: relative;
    z-index: 2;
  }


  .features-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }

  .feature-card {
    background: #FFFFFF;
    border: 1.5px solid #D4D4D4;
    box-shadow: 3px 4px 4px rgba(0, 0, 0, 0.25);
    border-radius: 36px;
    padding: 30px;
    display: flex;
    align-items: center;
    gap: 30px;
    transition: transform 0.2s ease;


    .image-wrapper {
      flex-shrink: 0;
      width: 190px;
      height: 190px;
      border-radius: 20px;
      overflow: hidden;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .description {
      font-size: 18px;
      font-weight: 300;
      line-height: 1.5;
      color: #000;
      margin: 0;

      .highlight {
        color: #7FB349; /* Darker green for text readability or match design */
        color: #6da830; /* Trying to match the visual "green" text often used in these designs, or just use B4EA7E but that might be too light for text */
        /* Figma check: The text color seems to be #B4EA7E in some places or just standard green. 
           Let's use a readable green close to the design accent. 
           The prompt image has distinct green text. 
           Let's stick to a readable green. */
        color: #8BC34A; 
        font-weight: 400;
      }
    }
  }
}

/* Responsive */
@media (max-width: 768px) {
  .content-section {
    overflow-x: hidden; /* Prevent horizontal scroll from blobs */
  }

  .section-header {
    flex-direction: column;
    gap: 15px;
    margin-bottom: 30px;
    
    .decorative-line {
      width: 60px;
    }
    
    .title {
      font-size: 24px;
    }
  }

  .struggles-container {
    padding: 30px 15px;
    
    .struggles-grid {
      grid-template-columns: 1fr 1fr; /* Keep 2 columns */
      column-gap: 20px; /* Smaller gap for mobile */
      row-gap: 20px;
    }
    
    .struggle-item {
      flex-direction: column; /* Stack dot and text */
      align-items: center; /* Center items */
      text-align: center;
      gap: 10px;

      .dot {
        margin-top: 0; /* Reset margin since stacked */
      }

      p {
        font-size: 14px; /* Reduce font size to fit */
      }
    }
  }

  .features-container {
    padding: 30px 15px;

    .features-grid {
      grid-template-columns: 1fr 1fr !important; /* Force 2 columns */
      gap: 15px; /* Smaller gap */
    }

    .feature-card {
      flex-direction: column;
      text-align: center;
      padding: 12px; /* Further reduce padding */
      border-radius: 16px; /* Smaller border radius */
      gap: 10px; /* Smaller gap */
      
      .image-wrapper {
        width: 80px; /* Fixed smaller width for mobile */
        height: 80px; /* Fixed height */
        aspect-ratio: 1/1;
        border-radius: 12px;
        margin: 0 auto; /* Center image */
      }
      
      .description {
        font-size: 12px; /* Smaller font */
        line-height: 1.3;
        /* Limit text lines if needed, or just let it flow */
      }
    }
  }

  /* Mobile adjustments for blobs */
  .gradient-blob {
    width: 150px; /* Smaller blobs */
    height: 150px;
    filter: blur(50px);
    opacity: 0.5; 
  }

  .left-blob {
    top: -10px;
    left: -40px;
  }

  .left-blob-2 {
    top: -5px;
    left: -20px;
  }

  .right-blob {
    top: -10px;
    right: -40px;
  }

  .right-blob-2 {
    top: -5px;
    right: -20px;
  }
}
</style>
