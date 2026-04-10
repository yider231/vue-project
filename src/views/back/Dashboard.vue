<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card>
          <div class="card-content">
            <div class="icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              <img src="@/assets/img/people.png" alt="总用户数">
            </div>
            <div>
              <div class="title">总用户数</div>
              <div class="number">{{ analysisRes?.systemOverview?.totalUsers }}</div>
              <div class="extra">活跃用户：{{ analysisRes?.systemOverview?.activeUsers }}</div> 
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="card-content">
            <div class="icon" style="background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);">
              <img src="@/assets/img/heart.png" alt="情绪日志">
            </div>
            <div>
              <div class="title">情绪日志</div>
              <div class="number">{{ analysisRes?.systemOverview?.totalDiaries }}</div>
              <div class="extra">今日新增：{{ analysisRes?.systemOverview?.todayNewDiaries }}</div> 
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="card-content">
            <div class="icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
              <img src="@/assets/img/session.png" alt="咨询会话">
            </div>
            <div>
              <div class="title">咨询会话</div>
              <div class="number">{{ analysisRes?.systemOverview?.totalSessions }}</div>
              <div class="extra">今日新增：{{ analysisRes?.systemOverview?.todayNewSessions }}</div> 
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="card-content">
            <div class="icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
              <img src="@/assets/img/emotion.png" alt="平均情绪">
            </div>
            <div>
              <div class="title">平均情绪</div>
              <div class="number">{{ analysisRes?.systemOverview?.avgMoodScore }}/10</div>
              <div class="extra">情绪健康指数</div> 
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">情绪趋势分析</div>
          </template>
          <div ref="emotionRef" style="width: 100%; height: 300px;"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">咨询会话统计</div>
          </template>
          <div class="session-content">
            <div class="session-item">
              <div class="title">总会话数</div>
              <div class="number">{{ analysisRes?.consultationStats?.totalSessions }}</div>
            </div>
            <div class="session-item">
              <div class="title">平均时长</div>
              <div class="number">{{ analysisRes?.consultationStats?.avgDurationMinutes }}分钟</div>
            </div>
            <div class="session-item">
              <div class="title">活跃用户</div>
              <div class="number">{{ analysisRes?.systemOverview?.activeUsers }}</div>
            </div>
          </div>
          <div ref="sessionRef" style="width: 100%; height: 200px;"></div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="24">
        <el-card>
          <template #header>
            <div class="card-header">用户活跃度趋势</div>
          </template>
          <div ref="activeRef" style="width: 100%; height: 300px;"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import { analysisData } from '@/api/admin'

const emotionRef = ref<any>(null)
const sessionRef = ref<any>(null)
const activeRef = ref<any>(null)

const analysisRes = ref<any>({})
onMounted(async () => {
  const res = await analysisData()
  analysisRes.value = res.data
  console.log('数据分析', analysisRes.value)

  const emotionChart = echarts.init(emotionRef.value)
  const sessionChart = echarts.init(sessionRef.value)
  const activeChart = echarts.init(activeRef.value)

  const emotionOption = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      top: 10,
      data: ['平均情绪评分', '记录数量']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: analysisRes.value?.emotionTrend?.map((item: any) => item.date),
      axisLine: {
        lineStyle: {
          color: '#ccc'
        }
      },
      axisLabel: {
        color: '#666'
      }
    },
    yAxis: [
      {
        type: 'value',
        name: '情绪评分',
        axisLine: {
          lineStyle: {
            color: '#f9e488'
          }
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#eee'
          }
        }
      },
      {
        type: 'value',
        name: '记录数量',
        axisLine: {
          lineStyle: {
            color: '#f78fb3'
          }
        },
        splitLine: {
          show: false
        }
      }
    ],
    series: [
      {
        name: '平均情绪评分',
        type: 'line',
        smooth: true,
        yAxisIndex: 0,
        data: analysisRes.value?.emotionTrend?.map((item: any) => item.avgMoodScore),
        lineStyle: {
          color: '#f9e488',
          width: 3
        },
        itemStyle: {
          color: '#f9e488'
        },
        areaStyle: {
          color: 'rgba(244, 238, 120, 0.2)'
        }
      },
      {
        name: '记录数量',
        type: 'line',
        smooth: true,
        yAxisIndex: 1,
        data: analysisRes.value?.emotionTrend?.map((item: any) => item.recordCount),
        lineStyle: {
          color: '#f78fb3',
          width: 3
        },
        itemStyle: {
          color: '#f78fb3'
        },
        areaStyle: {
          color: 'rgba(25, 139, 171, 0.2)'
        }
      }
    ]
  }
  const sessionOption = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      top: 10,
      data: ['会话数量', '参与用户数']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: analysisRes.value?.consultationStats?.dailyTrend?.map((item: any) => item.date),
      axisLine: {
        lineStyle: {
          color: '#ccc'
        }
      },
      axisLabel: {
        color: '#666'
      }
    },
    yAxis: [
      {
        type: 'value',
        name: '会话数量',
        axisLine: {
          lineStyle: {
            color: '#badcfe'
          }
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#eee'
          }
        }
      },
      {
        type: 'value',
        name: '参与用户数',
        axisLine: {
          lineStyle: {
            color: '#a29bfe'
          }
        },
        splitLine: {
          show: false
        }
      }
    ],
    series: [
      {
        name: '会话数量',
        type: 'bar',
        yAxisIndex: 0,
        data: analysisRes.value?.consultationStats?.dailyTrend?.map((item: any) => item.sessionCount),
        lineStyle: {
          color: '#badcfe',
          width: 3
        },
        itemStyle: {
          color: '#badcfe'
        }
      },
      {
        name: '参与用户数',
        type: 'bar',
        yAxisIndex: 1,
        data: analysisRes.value?.consultationStats?.dailyTrend?.map((item: any) => item.userCount),
        lineStyle: {
          color: '#a29bfe',
          width: 3
        },
        itemStyle: {
          color: '#a29bfe'
        }
      }
    ]
  }
  const activeOption = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      top: 10,
      data: ['活跃用户', '新增用户','日记用户','咨询用户']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: analysisRes.value?.userActivity?.map((item: any) => item.date),
      axisLine: {
        lineStyle: {
          color: '#ccc'
        }
      },
      axisLabel: {
        color: '#666'
      }
    },
    yAxis: [
      {
        type: 'value',
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#eee'
          }
        }
      }
    ],
    series: [
      {
        name: '活跃用户',
        type: 'line',
        smooth: true,
        yAxisIndex: 0,
        data: analysisRes.value?.userActivity?.map((item: any) => item.activeUsers),
        lineStyle: {
          color: '#81ecec',
          width: 3
        },
        itemStyle: {
          color: '#81ecec'
        }
      },
      {
        name: '新增用户',
        type: 'line',
        smooth: true,
        yAxisIndex: 0,
        data: analysisRes.value?.userActivity?.map((item: any) => item.newUsers),
        lineStyle: {
          color: '#ff7675',
          width: 3
        },
        itemStyle: {
          color: '#ff7675'
        }
      },
      {
        name: '日记用户',
        type: 'line',
        smooth: true,
        yAxisIndex: 0,
        data: analysisRes.value?.userActivity?.map((item: any) => item.diaryUsers),
        lineStyle: {
          color: '#ffa573',
          width: 3
        },
        itemStyle: {
          color: '#ffa573'
        }
      },
      {
        name: '咨询用户',
        type: 'line',
        smooth: true,
        yAxisIndex: 0,
        data: analysisRes.value?.userActivity?.map((item: any) => item.consultationUsers),
        lineStyle: {
          color: '#b8e994',
          width: 3
        },
        itemStyle: {
          color: '#b8e994'
        }
      }
    ]
  }

  emotionChart.setOption(emotionOption)
  sessionChart.setOption(sessionOption)
  activeChart.setOption(activeOption)
})
</script>

<style scoped>
.card-content {
  display: flex;
  align-items: center;
  /* justify-content: center; */
  .icon {
    width: 60px;
    height: 60px;
    border-radius: 20%;
    margin-right: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    img {
      width: 40px;
      height: 40px;
    }
  }
  .title {
    font-size: 14px;
    color: #909399;
  }
  .number {
    font-size: 14px;
  }
  .extra {
    font-size: 12px;
    color: #909399;
  }
}

.card-header {
  font-size: 16px;
  font-weight: bold;
}

.session-content {
  height: 100px;
  padding: 0 100px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .session-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    .title {
      font-size: 12px;
      color: #909399;
    }
    .number {
      font-size: 16px;
      font-weight: bold;
    }
  }
}
</style>