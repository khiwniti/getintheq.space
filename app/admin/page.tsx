'use client'

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FolderOpen, 
  Brain, 
  FileText, 
  MessageSquare, 
  Eye, 
  Users, 
  TrendingUp,
  Calendar,
  Plus,
  ExternalLink
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

interface DashboardStats {
  projects: { total: number; active: number; featured: number };
  blog: { total: number; published: number; drafts: number };
  playground: { total: number; active: number; usage: number };
  contact: { total: number; unread: number };
  analytics: { views: number; visitors: number; growth: number };
}

interface RecentActivity {
  id: string;
  type: 'project' | 'blog' | 'contact' | 'playground';
  title: string;
  description: string;
  timestamp: Date;
  status?: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    projects: { total: 12, active: 10, featured: 3 },
    blog: { total: 8, published: 6, drafts: 2 },
    playground: { total: 5, active: 5, usage: 1247 },
    contact: { total: 23, unread: 3 },
    analytics: { views: 15420, visitors: 8934, growth: 12.5 }
  });

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'contact',
      title: 'New Contact Message',
      description: 'John Doe sent a message about collaboration',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      status: 'unread'
    },
    {
      id: '2',
      type: 'blog',
      title: 'Blog Post Published',
      description: 'AI in Modern Web Development',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      status: 'published'
    },
    {
      id: '3',
      type: 'project',
      title: 'Project Updated',
      description: 'AI Analytics Platform - Added new features',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      status: 'active'
    },
    {
      id: '4',
      type: 'playground',
      title: 'High Usage Alert',
      description: 'Text Generator reached 500 uses today',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago
      status: 'active'
    }
  ]);

  const statCards = [
    {
      title: 'Projects',
      icon: FolderOpen,
      total: stats.projects.total,
      subtitle: `${stats.projects.active} active, ${stats.projects.featured} featured`,
      color: 'from-blue-500 to-cyan-500',
      href: '/admin/projects'
    },
    {
      title: 'Blog Posts',
      icon: FileText,
      total: stats.blog.total,
      subtitle: `${stats.blog.published} published, ${stats.blog.drafts} drafts`,
      color: 'from-green-500 to-emerald-500',
      href: '/admin/blog'
    },
    {
      title: 'AI Playground',
      icon: Brain,
      total: stats.playground.total,
      subtitle: `${stats.playground.usage} total uses`,
      color: 'from-purple-500 to-pink-500',
      href: '/admin/playground'
    },
    {
      title: 'Contact Messages',
      icon: MessageSquare,
      total: stats.contact.total,
      subtitle: `${stats.contact.unread} unread`,
      color: 'from-orange-500 to-red-500',
      href: '/admin/contact'
    }
  ];

  const quickActions = [
    { title: 'New Project', href: '/admin/projects/new', icon: FolderOpen, color: 'bg-blue-500' },
    { title: 'Write Post', href: '/admin/blog/new', icon: FileText, color: 'bg-green-500' },
    { title: 'Add AI Tool', href: '/admin/playground/new', icon: Brain, color: 'bg-purple-500' },
    { title: 'View Analytics', href: '/admin/analytics', icon: TrendingUp, color: 'bg-orange-500' }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'project': return FolderOpen;
      case 'blog': return FileText;
      case 'contact': return MessageSquare;
      case 'playground': return Brain;
      default: return Calendar;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'project': return 'text-blue-500';
      case 'blog': return 'text-green-500';
      case 'contact': return 'text-orange-500';
      case 'playground': return 'text-purple-500';
      default: return 'text-gray-500';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Khiwniti! 👋</h1>
            <p className="text-purple-100">
              Here's what's happening with your portfolio today.
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{stats.analytics.views.toLocaleString()}</div>
            <div className="text-sm text-purple-100">Total Views</div>
            <div className="flex items-center mt-1">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span className="text-sm">+{stats.analytics.growth}%</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <Link href={card.href}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {card.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${card.color}`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{card.total}</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      {card.subtitle}
                    </p>
                  </CardContent>
                </Link>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={action.title}
                    variant="outline"
                    className="w-full justify-start"
                    asChild
                  >
                    <Link href={action.href}>
                      <div className={`p-1 rounded ${action.color} mr-3`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      {action.title}
                    </Link>
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => {
                  const Icon = getActivityIcon(activity.type);
                  return (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${getActivityColor(activity.type)} bg-opacity-10`}>
                        <Icon className={`w-4 h-4 ${getActivityColor(activity.type)}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.title}
                          </p>
                          <span className="text-xs text-gray-500">
                            {formatTimeAgo(activity.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {activity.description}
                        </p>
                        {activity.status && (
                          <Badge variant="secondary" className="mt-1 text-xs">
                            {activity.status}
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Analytics Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Analytics Overview
              </CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link href="/admin/analytics">
                  View Details
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-500">{stats.analytics.views.toLocaleString()}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Page Views</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">{stats.analytics.visitors.toLocaleString()}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Unique Visitors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-500">+{stats.analytics.growth}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Growth Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
