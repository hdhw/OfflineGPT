import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  SunIcon, 
  MoonIcon, 
  ComputerDesktopIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const SettingsPage: React.FC = () => {
  const { theme, setTheme, isDarkMode } = useTheme();
  const [settings, setSettings] = useState({
    model: 'microsoft/DialoGPT-medium',
    maxTokens: 1000,
    temperature: 0.7,
    topP: 0.95,
    topK: 50,
    saveHistory: true,
    autoUpdate: true,
  });
  
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{ type: 'success' | 'error' | null; message: string | null }>({ type: null, message: null });

  // Load saved settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('offlinegpt-settings');
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings(prev => ({
          ...prev,
          ...parsedSettings,
        }));
      } catch (error) {
        console.error('Failed to parse saved settings', error);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    setSettings(prev => ({
      ...prev,
      [name]: type === 'number' || type === 'range' 
        ? parseFloat(value) 
        : type === 'checkbox' 
          ? (e.target as HTMLInputElement).checked
          : value
    }));
  };

  const saveSettings = () => {
    setIsSaving(true);
    setSaveStatus({ type: null, message: null });
    
    // Simulate API call
    setTimeout(() => {
      try {
        localStorage.setItem('offlinegpt-settings', JSON.stringify(settings));
        setSaveStatus({ 
          type: 'success', 
          message: 'Settings saved successfully!' 
        });
      } catch (error) {
        console.error('Failed to save settings', error);
        setSaveStatus({ 
          type: 'error', 
          message: 'Failed to save settings. Please try again.' 
        });
      } finally {
        setIsSaving(false);
        
        // Clear status after 3 seconds
        setTimeout(() => {
          setSaveStatus({ type: null, message: null });
        }, 3000);
      }
    }, 500);
  };

  const themeOptions = [
    { name: 'Light', value: 'light', icon: SunIcon },
    { name: 'Dark', value: 'dark', icon: MoonIcon },
    { name: 'System', value: 'system', icon: ComputerDesktopIcon },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Customize your OfflineGPT experience
        </p>
      </div>

      <div className="space-y-8">
        {/* Theme Selection */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Appearance</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Theme
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {themeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setTheme(option.value as any)}
                    className={`flex items-center justify-center p-4 rounded-lg border-2 transition-colors ${
                      theme === option.value
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <option.icon 
                      className={`h-5 w-5 mr-2 ${
                        theme === option.value 
                          ? 'text-blue-600 dark:text-blue-400' 
                          : 'text-gray-500 dark:text-gray-400'
                      }`} 
                    />
                    <span className={theme === option.value ? 'text-blue-700 dark:text-blue-300 font-medium' : 'text-gray-700 dark:text-gray-300'}>
                      {option.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Model Settings */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Model Settings</h2>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="model" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Model
              </label>
              <select
                id="model"
                name="model"
                value={settings.model}
                onChange={handleInputChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="microsoft/DialoGPT-small">DialoGPT Small</option>
                <option value="microsoft/DialoGPT-medium">DialoGPT Medium</option>
                <option value="microsoft/DialoGPT-large">DialoGPT Large</option>
                <option value="gpt2">GPT-2</option>
                <option value="facebook/opt-350m">OPT 350M</option>
              </select>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Note: Larger models require more system resources.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="temperature" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Temperature: {settings.temperature}
                </label>
                <input
                  type="range"
                  id="temperature"
                  name="temperature"
                  min="0"
                  max="2"
                  step="0.1"
                  value={settings.temperature}
                  onChange={handleInputChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Precise</span>
                  <span>Balanced</span>
                  <span>Creative</span>
                </div>
              </div>

              <div>
                <label htmlFor="maxTokens" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Max Tokens: {settings.maxTokens}
                </label>
                <input
                  type="range"
                  id="maxTokens"
                  name="maxTokens"
                  min="100"
                  max="4000"
                  step="100"
                  value={settings.maxTokens}
                  onChange={handleInputChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Shorter</span>
                  <span>Longer</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="topP" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Top-P: {settings.topP}
                </label>
                <input
                  type="range"
                  id="topP"
                  name="topP"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={settings.topP}
                  onChange={handleInputChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>

              <div>
                <label htmlFor="topK" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Top-K: {settings.topK}
                </label>
                <input
                  type="range"
                  id="topK"
                  name="topK"
                  min="0"
                  max="100"
                  step="1"
                  value={settings.topK}
                  onChange={handleInputChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Other Settings */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Other Settings</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label htmlFor="saveHistory" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Save Chat History
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Your chat history is stored locally on your device.
                </p>
              </div>
              <div className="flex items-center">
                <button
                  type="button"
                  className={`${
                    settings.saveHistory ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'
                  } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                  role="switch"
                  aria-checked={settings.saveHistory}
                  onClick={() => setSettings(prev => ({ ...prev, saveHistory: !prev.saveHistory }))}
                >
                  <span className="sr-only">Save chat history</span>
                  <span
                    className={`${
                      settings.saveHistory ? 'translate-x-5' : 'translate-x-0'
                    } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                  />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label htmlFor="autoUpdate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Auto-update
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Automatically check for updates on startup.
                </p>
              </div>
              <div className="flex items-center">
                <button
                  type="button"
                  className={`${
                    settings.autoUpdate ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'
                  } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                  role="switch"
                  aria-checked={settings.autoUpdate}
                  onClick={() => setSettings(prev => ({ ...prev, autoUpdate: !prev.autoUpdate }))}
                >
                  <span className="sr-only">Auto-update</span>
                  <span
                    className={`${
                      settings.autoUpdate ? 'translate-x-5' : 'translate-x-0'
                    } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <div className="flex items-center space-x-4">
            {saveStatus.message && (
              <div className={`flex items-center text-sm font-medium ${
                saveStatus.type === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {saveStatus.type === 'success' ? (
                  <CheckCircleIcon className="h-5 w-5 mr-1" />
                ) : (
                  <XCircleIcon className="h-5 w-5 mr-1" />
                )}
                {saveStatus.message}
              </div>
            )}
            <button
              type="button"
              onClick={saveSettings}
              disabled={isSaving}
              className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                isSaving ? 'opacity-75 cursor-not-allowed' : ''
              }`}
            >
              {isSaving ? (
                <>
                  <ArrowPathIcon className="animate-spin -ml-1 mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
