import React, { useState } from 'react';
import { Users, BookOpen, Building, Calendar, Plus, Edit, Trash2, Search } from 'lucide-react';
import { useTimetable } from '../contexts/TimetableContext';
import FacultyManagement from './admin/FacultyManagement';
import SubjectManagement from './admin/SubjectManagement';
import BranchManagement from './admin/BranchManagement';
import TimetableManagement from './admin/TimetableManagement';

type TabType = 'overview' | 'faculties' | 'subjects' | 'branches' | 'timetable';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const { faculties, subjects, branches, timetableEntries } = useTimetable();

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Calendar },
    { id: 'faculties', name: 'Faculties', icon: Users },
    { id: 'subjects', name: 'Subjects', icon: BookOpen },
    { id: 'branches', name: 'Branches', icon: Building },
    { id: 'timetable', name: 'Timetable', icon: Calendar },
  ];

  const stats = [
    { name: 'Total Faculties', value: faculties.length, icon: Users, color: 'bg-blue-500' },
    { name: 'Total Subjects', value: subjects.length, icon: BookOpen, color: 'bg-green-500' },
    { name: 'Total Branches', value: branches.length, icon: Building, color: 'bg-purple-500' },
    { name: 'Timetable Entries', value: timetableEntries.length, icon: Calendar, color: 'bg-orange-500' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h2>
            
            {/* Stats Grid */}
            <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.name} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center">
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <button
                    onClick={() => setActiveTab('faculties')}
                    className="flex items-center space-x-2 p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Add Faculty</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('subjects')}
                    className="flex items-center space-x-2 p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Add Subject</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('branches')}
                    className="flex items-center space-x-2 p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Add Branch</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('timetable')}
                    className="flex items-center space-x-2 p-4 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Manage Schedule</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'faculties':
        return <FacultyManagement />;
      case 'subjects':
        return <SubjectManagement />;
      case 'branches':
        return <BranchManagement />;
      case 'timetable':
        return <TimetableManagement />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your institution's timetable system</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-2 shadow-lg border border-gray-200 mb-8">
          <div className="flex space-x-2 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="transition-all duration-300">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;