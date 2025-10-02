import React, { useState, useEffect } from 'react';
import { 
  ArrowDownTrayIcon, 
  CheckCircleIcon, 
  CloudArrowDownIcon, 
  ExclamationTriangleIcon,
  ArrowPathIcon,
  ServerIcon,
  CpuChipIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

interface Model {
  id: string;
  name: string;
  size: string;
  description: string;
  downloaded: boolean;
  downloading: boolean;
  downloadProgress: number;
  isDefault: boolean;
  ramRequired: string;
  vramRequired: string;
}

const ModelsPage: React.FC = () => {
  const [models, setModels] = useState<Model[]>([
    {
      id: 'microsoft/DialoGPT-medium',
      name: 'DialoGPT Medium',
      size: '1.5 GB',
      description: 'A medium-sized conversational model with good performance and reasonable resource usage.',
      downloaded: true,
      downloading: false,
      downloadProgress: 100,
      isDefault: true,
      ramRequired: '8GB',
      vramRequired: '4GB',
    },
    {
      id: 'microsoft/DialoGPT-small',
      name: 'DialoGPT Small',
      size: '500 MB',
      description: 'A smaller, faster model with decent conversational abilities. Good for less powerful systems.',
      downloaded: false,
      downloading: false,
      downloadProgress: 0,
      isDefault: false,
      ramRequired: '4GB',
      vramRequired: '2GB',
    },
    {
      id: 'microsoft/DialoGPT-large',
      name: 'DialoGPT Large',
      size: '3.2 GB',
      description: 'A larger model with better conversational abilities but higher resource requirements.',
      downloaded: false,
      downloading: false,
      downloadProgress: 0,
      isDefault: false,
      ramRequired: '16GB',
      vramRequired: '8GB',
    },
    {
      id: 'gpt2',
      name: 'GPT-2',
      size: '1.3 GB',
      description: 'The original GPT-2 model. Good for general text generation.',
      downloaded: false,
      downloading: false,
      downloadProgress: 0,
      isDefault: false,
      ramRequired: '8GB',
      vramRequired: '4GB',
    },
    {
      id: 'facebook/opt-350m',
      name: 'OPT 350M',
      size: '1.1 GB',
      description: 'A smaller version of Meta\'s OPT model. Balanced performance and resource usage.',
      downloaded: false,
      downloading: false,
      downloadProgress: 0,
      isDefault: false,
      ramRequired: '6GB',
      vramRequired: '3GB',
    },
  ]);

  const [selectedModel, setSelectedModel] = useState<string>('microsoft/DialoGPT-medium');
  const [isLoading, setIsLoading] = useState(true);
  const [systemInfo, setSystemInfo] = useState({
    totalRAM: 0,
    freeRAM: 0,
    totalVRAM: 0,
    freeVRAM: 0,
    diskSpace: 0,
  });

  // Simulate loading system info
  useEffect(() => {
    const timer = setTimeout(() => {
      // In a real app, you would get this from the system
      setSystemInfo({
        totalRAM: 16 * 1024, // 16GB in MB
        freeRAM: 8 * 1024,   // 8GB free
        totalVRAM: 8 * 1024, // 8GB in MB
        freeVRAM: 4 * 1024,  // 4GB free
        diskSpace: 102400,   // 100GB free
      });
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleModelSelect = (modelId: string) => {
    setSelectedModel(modelId);
  };

  const handleDownload = (modelId: string) => {
    setModels(prevModels =>
      prevModels.map(model =>
        model.id === modelId
          ? { ...model, downloading: true, downloadProgress: 0 }
          : model
      )
    );

    // Simulate download progress
    const interval = setInterval(() => {
      setModels(prevModels =>
        prevModels.map(model => {
          if (model.id === modelId && model.downloading) {
            const newProgress = Math.min(model.downloadProgress + 10, 100);
            const downloadComplete = newProgress === 100;
            
            if (downloadComplete) {
              clearInterval(interval);
              setTimeout(() => {
                setModels(prev =>
                  prev.map(m =>
                    m.id === modelId
                      ? { ...m, downloaded: true, downloading: false, downloadProgress: 100 }
                      : m
                  )
                );
              }, 500);
            }
            
            return { ...model, downloadProgress: newProgress };
          }
          return model;
        })
      );
    }, 300);
  };

  const handleDelete = (modelId: string) => {
    if (window.confirm('Are you sure you want to delete this model? This action cannot be undone.')) {
      setModels(prevModels =>
        prevModels.map(model =>
          model.id === modelId
            ? { ...model, downloaded: false, downloadProgress: 0 }
            : model
        )
      );
    }
  };

  const handleSetAsDefault = (modelId: string) => {
    setModels(prevModels =>
      prevModels.map(model => ({
        ...model,
        isDefault: model.id === modelId,
      }))
    );
    setSelectedModel(modelId);
    // In a real app, you would save this preference to the backend
  };

  const getModelCardClass = (model: Model) => {
    if (model.downloaded) {
      return model.isDefault 
        ? 'ring-2 ring-blue-500 border-blue-500'
        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600';
    }
    return 'border-gray-200 dark:border-gray-700 opacity-70';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Models</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage and download AI models for offline use
        </p>
      </div>

      {/* System Info */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-8">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">System Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <div className="flex items-center">
              <ServerIcon className="h-5 w-5 text-blue-500 mr-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">RAM</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {(systemInfo.freeRAM / 1024).toFixed(1)} GB
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Free of {(systemInfo.totalRAM / 1024).toFixed(1)} GB
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <div className="flex items-center">
              <CpuChipIcon className="h-5 w-5 text-purple-500 mr-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">VRAM</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {(systemInfo.freeVRAM / 1024).toFixed(1)} GB
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Free of {(systemInfo.totalVRAM / 1024).toFixed(1)} GB
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <div className="flex items-center">
              <ArrowDownTrayIcon className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Storage</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {systemInfo.diskSpace} GB
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Free space available
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 text-yellow-500 mr-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Performance</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {systemInfo.freeRAM > 8000 ? 'High' : systemInfo.freeRAM > 4000 ? 'Medium' : 'Low'}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Based on available RAM
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg border border-blue-100 dark:border-blue-800">
            <div className="flex items-center">
              <CheckCircleIcon className="h-5 w-5 text-blue-500 mr-2" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Current Model</span>
            </div>
            <div className="mt-2">
              <div className="text-lg font-bold text-blue-900 dark:text-blue-100 truncate">
                {models.find(m => m.isDefault)?.name || 'None'}
              </div>
              <div className="text-xs text-blue-700/70 dark:text-blue-300/70">
                {models.find(m => m.isDefault)?.id || 'No model selected'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Model List */}
      <div className="space-y-4">
        {models.map((model) => (
          <div 
            key={model.id}
            className={`bg-white dark:bg-gray-800 border rounded-lg p-4 transition-all duration-200 ${getModelCardClass(model)}`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white truncate">
                    {model.name}
                  </h3>
                  {model.isDefault && (
                    <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      Default
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {model.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                    {model.size}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                    RAM: {model.ramRequired}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                    VRAM: {model.vramRequired}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 md:mt-0 flex-shrink-0 flex md:ml-4 space-x-2">
                {model.downloaded ? (
                  <>
                    {!model.isDefault && (
                      <button
                        type="button"
                        onClick={() => handleSetAsDefault(model.id)}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        Set as Default
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(model.id)}
                      className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-600"
                    >
                      Delete
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleDownload(model.id)}
                    disabled={model.downloading}
                    className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white ${
                      model.downloading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
                    } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                  >
                    {model.downloading ? (
                      <>
                        <ArrowPathIcon className="animate-spin -ml-1 mr-1 h-3 w-3" />
                        Downloading...
                      </>
                    ) : (
                      <>
                        <CloudArrowDownIcon className="-ml-0.5 mr-1 h-4 w-4" />
                        Download
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
            
            {model.downloading && (
              <div className="mt-3">
                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full" 
                    style={{ width: `${model.downloadProgress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>Downloading...</span>
                  <span>{model.downloadProgress}%</span>
                </div>
              </div>
            )}
            
            {!model.downloaded && (
              <div className="mt-2 flex items-center text-xs text-yellow-600 dark:text-yellow-400">
                <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
                <span>This model is not downloaded yet.</span>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Add Custom Model Button */}
      <div className="mt-6">
        <button
          type="button"
          className="inline-flex items-center px-4 py-2 border border-dashed border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          <svg className="-ml-1 mr-2 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Custom Model
        </button>
      </div>
    </div>
  );
};

export default ModelsPage;
