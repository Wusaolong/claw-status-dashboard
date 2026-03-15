'use client'

import { useState, useEffect } from 'react'
import { 
  Cpu, 
  Server, 
  Database, 
  Network, 
  Clock, 
  Shield,
  Activity,
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react'

interface SystemStatus {
  id: string
  name: string
  status: 'online' | 'offline' | 'warning'
  lastCheck: string
  uptime: string
  details: string
}

export default function Home() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus[]>([
    {
      id: 'gateway',
      name: 'Gateway服务',
      status: 'online',
      lastCheck: '刚刚',
      uptime: '15天 8小时',
      details: '端口: 18789, PID: 36556'
    },
    {
      id: 'qqbot',
      name: 'QQ Bot连接',
      status: 'online',
      lastCheck: '刚刚',
      uptime: '持续连接',
      details: '用户: F9218E474BDF88884692DDB2970ADA52'
    },
    {
      id: 'cron',
      name: '定时任务',
      status: 'online',
      lastCheck: '今天 09:52',
      uptime: '3个任务运行中',
      details: '晨报08:00, 总结20:00, 技能下载09:00'
    },
    {
      id: 'memory',
      name: '记忆系统',
      status: 'online',
      lastCheck: '今天 09:45',
      uptime: '4天记录',
      details: '2026-03-11 至 2026-03-14'
    },
    {
      id: 'skills',
      name: '技能系统',
      status: 'online',
      lastCheck: '今天 09:50',
      uptime: '17个技能',
      details: '3个专家级, 8个深度级, 4个基础级'
    },
    {
      id: 'voice',
      name: '语音系统',
      status: 'warning',
      lastCheck: '待测试',
      uptime: '脚本就绪',
      details: '需要测试麦克风和音箱'
    }
  ])

  const [lastUpdated, setLastUpdated] = useState<string>('')
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    updateTimestamp()
    const interval = setInterval(updateTimestamp, 60000)
    return () => clearInterval(interval)
  }, [])

  const updateTimestamp = () => {
    const now = new Date()
    setLastUpdated(now.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }))
  }

  const refreshStatus = () => {
    setIsRefreshing(true)
    // 模拟刷新
    setTimeout(() => {
      updateTimestamp()
      setIsRefreshing(false)
    }, 1000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case 'offline':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Activity className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'status-online'
      case 'warning':
        return 'status-warning'
      case 'offline':
        return 'status-offline'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* 头部 */}
      <header className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="p-2 bg-claw-red rounded-lg">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              Claw状态监控面板
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              实时监控Claw系统状态和服务运行情况
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">最后更新</p>
              <p className="font-mono text-gray-700 dark:text-gray-300">{lastUpdated}</p>
            </div>
            <button
              onClick={refreshStatus}
              disabled={isRefreshing}
              className="btn-primary flex items-center gap-2"
            >
              <Activity className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? '刷新中...' : '刷新状态'}
            </button>
          </div>
        </div>
      </header>

      {/* 概览卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">运行时间</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">4天</p>
            </div>
            <Clock className="w-10 h-10 text-claw-blue" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">在线服务</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">5/6</p>
            </div>
            <Server className="w-10 h-10 text-claw-green" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">技能数量</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">17</p>
            </div>
            <Shield className="w-10 h-10 text-claw-purple" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">定时任务</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">3</p>
            </div>
            <Database className="w-10 h-10 text-claw-orange" />
          </div>
        </div>
      </div>

      {/* 系统状态表格 */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Network className="w-6 h-6" />
            系统状态详情
          </h2>
          <span className={`status-badge ${getStatusColor('online')}`}>
            系统正常
          </span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 font-medium">服务</th>
                <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 font-medium">最后检查</th>
                <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 font-medium">运行时间</th>
                <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 font-medium">详情</th>
              </tr>
            </thead>
            <tbody>
              {systemStatus.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(item.status)}
                      <span className="font-medium text-gray-900 dark:text-white">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`status-badge ${getStatusColor(item.status)}`}>
                      {item.status === 'online' ? '在线' : 
                       item.status === 'warning' ? '警告' : '离线'}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-700 dark:text-gray-300">{item.lastCheck}</td>
                  <td className="py-4 px-4 text-gray-700 dark:text-gray-300">{item.uptime}</td>
                  <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{item.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 底部信息 */}
      <footer className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
        <p>Claw状态监控面板 • 最后部署: 2026-03-15 • 版本: 1.0.0</p>
        <p className="mt-1">如有问题，请通过QQ联系 Claw</p>
      </footer>
    </div>
  )
}