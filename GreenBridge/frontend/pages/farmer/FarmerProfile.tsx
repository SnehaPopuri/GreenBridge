import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import FarmerLayout from '../../components/farmer/FarmerLayout';
import { useAuth } from '../../contexts/AuthContext';
import { authAPI } from '../../services/api';

const FarmerProfile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    farmDetails: {
      farmName: '',
      farmSize: '',
      location: '',
      description: '',
      specialties: '',
      certifications: '',
      establishedYear: '',
    }
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        farmDetails: {
          farmName: user.farmDetails?.farmName || '',
          farmSize: user.farmDetails?.farmSize || '',
          location: user.farmDetails?.location || '',
          description: user.farmDetails?.description || '',
          specialties: user.farmDetails?.specialties || '',
          certifications: user.farmDetails?.certifications || '',
          establishedYear: user.farmDetails?.establishedYear || '',
        }
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const loadingToast = toast.loading('Updating profile...');

    try {
      const response = await authAPI.updateProfile(formData);
      if (response.data?.user) {
        updateUser(response.data.user);
        
        // Update local form data to reflect saved changes
        setFormData({
          name: response.data.user.name || '',
          email: response.data.user.email || '',
          phone: response.data.user.phone || '',
          farmDetails: {
            farmName: response.data.user.farmDetails?.farmName || '',
            farmSize: response.data.user.farmDetails?.farmSize || '',
            location: response.data.user.farmDetails?.location || '',
            description: response.data.user.farmDetails?.description || '',
            specialties: response.data.user.farmDetails?.specialties || '',
            certifications: response.data.user.farmDetails?.certifications || '',
            establishedYear: response.data.user.farmDetails?.establishedYear || '',
          }
        });
      }
      
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      toast.success('Profile updated successfully!', { id: loadingToast });
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to update profile';
      setError(errorMessage);
      toast.error(errorMessage, { id: loadingToast });
    } finally {
      setLoading(false);
    }
  };

  return (
    <FarmerLayout>
      <div className="flex flex-col max-w-[1400px] mx-auto w-full p-6 md:p-8">
        {/* Header */}
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Farm Profile</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">Manage your farm information and details.</p>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-text-main font-semibold rounded-lg transition-colors text-sm sm:text-base"
            >
              <span className="material-symbols-outlined text-sm">edit</span>
              Edit Profile
            </button>
          )}
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Profile Summary Card */}
          <div className="lg:col-span-1">
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6 lg:sticky lg:top-24">
              <div className="text-center mb-6">
                <div className="w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-5xl sm:text-6xl text-primary">agriculture</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold">{formData.farmDetails.farmName || 'Farm Name'}</h3>
                <p className="text-xs sm:text-sm text-slate-500">{formData.farmDetails.location || 'Location'}</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-primary">person</span>
                  <div>
                    <p className="font-medium">Owner</p>
                    <p className="text-slate-500">{formData.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-primary">calendar_today</span>
                  <div>
                    <p className="font-medium">Established</p>
                    <p className="text-slate-500">{formData.farmDetails.establishedYear || 'Not set'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-primary">landscape</span>
                  <div>
                    <p className="font-medium">Farm Size</p>
                    <p className="text-slate-500">{formData.farmDetails.farmSize || 'Not set'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6">
                <h3 className="text-lg font-bold mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      disabled
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg opacity-60 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Farm Information */}
              <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6">
                <h3 className="text-lg font-bold mb-4">Farm Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Farm Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.farmDetails.farmName}
                      onChange={(e) => setFormData({
                        ...formData,
                        farmDetails: {...formData.farmDetails, farmName: e.target.value}
                      })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Location *</label>
                    <input
                      type="text"
                      required
                      value={formData.farmDetails.location}
                      onChange={(e) => setFormData({
                        ...formData,
                        farmDetails: {...formData.farmDetails, location: e.target.value}
                      })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Farm Size</label>
                    <input
                      type="text"
                      placeholder="e.g., 50 acres"
                      value={formData.farmDetails.farmSize}
                      onChange={(e) => setFormData({
                        ...formData,
                        farmDetails: {...formData.farmDetails, farmSize: e.target.value}
                      })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Established Year</label>
                    <input
                      type="text"
                      placeholder="e.g., 2010"
                      value={formData.farmDetails.establishedYear}
                      onChange={(e) => setFormData({
                        ...formData,
                        farmDetails: {...formData.farmDetails, establishedYear: e.target.value}
                      })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Farm Description</label>
                    <textarea
                      rows={4}
                      value={formData.farmDetails.description}
                      onChange={(e) => setFormData({
                        ...formData,
                        farmDetails: {...formData.farmDetails, description: e.target.value}
                      })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                      placeholder="Tell customers about your farm, your farming practices, and what makes your produce special..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Specialties</label>
                    <input
                      type="text"
                      placeholder="e.g., Organic vegetables, Heirloom tomatoes, Fresh herbs"
                      value={formData.farmDetails.specialties}
                      onChange={(e) => setFormData({
                        ...formData,
                        farmDetails: {...formData.farmDetails, specialties: e.target.value}
                      })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Certifications</label>
                    <input
                      type="text"
                      placeholder="e.g., USDA Organic, Non-GMO, Fair Trade"
                      value={formData.farmDetails.certifications}
                      onChange={(e) => setFormData({
                        ...formData,
                        farmDetails: {...formData.farmDetails, certifications: e.target.value}
                      })}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 sm:flex-none px-6 py-3 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setError('');
                      // Reset form to user data
                      if (user) {
                        setFormData({
                          name: user.name || '',
                          email: user.email || '',
                          phone: user.phone || '',
                          farmDetails: {
                            farmName: user.farmDetails?.farmName || '',
                            farmSize: user.farmDetails?.farmSize || '',
                            location: user.farmDetails?.location || '',
                            description: user.farmDetails?.description || '',
                            specialties: user.farmDetails?.specialties || '',
                            certifications: user.farmDetails?.certifications || '',
                            establishedYear: user.farmDetails?.establishedYear || '',
                          }
                        });
                      }
                    }}
                    className="flex-1 sm:flex-none px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-text-main dark:text-white font-semibold rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </FarmerLayout>
  );
};

export default FarmerProfile;
