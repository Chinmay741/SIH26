import React, { useState } from "react";
import { Droplet, Activity, MapPin, Calendar, Loader2 } from "lucide-react";

export function PredictionPage() {
  const [formData, setFormData] = useState({
    District: "",
    Tehsil: "",
    Block: "",
    Station: "",
    Latitude: "",
    Longitude: "",
    Year: new Date().getFullYear(),
    Month: new Date().getMonth() + 1
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Assuming your frontend uses an API interceptor or proxies /api to the backend
      const response = await fetch('/api/ml/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` // Include token if auth is required
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to get prediction');
      }

      const data = await response.json();
      setResult(data.predicted_gwl_meters);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
              <Droplet size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Groundwater AI Prediction</h1>
              <p className="text-slate-500 text-sm">Use our advanced ML model to forecast groundwater levels.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  District
                </label>
                <input required type="text" name="District" value={formData.District} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. Faridabad" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  Tehsil
                </label>
                <input required type="text" name="Tehsil" value={formData.Tehsil} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. Ballabgarh" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  Block
                </label>
                <input required type="text" name="Block" value={formData.Block} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. BALLABGARH" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  Station
                </label>
                <input required type="text" name="Station" value={formData.Station} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. Station Name" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Activity size={16} className="text-slate-400" />
                  Latitude
                </label>
                <input required type="number" step="any" name="Latitude" value={formData.Latitude} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. 28.33" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Activity size={16} className="text-slate-400" />
                  Longitude
                </label>
                <input required type="number" step="any" name="Longitude" value={formData.Longitude} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. 77.31" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Calendar size={16} className="text-slate-400" />
                  Year
                </label>
                <input required type="number" name="Year" value={formData.Year} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Calendar size={16} className="text-slate-400" />
                  Month (1-12)
                </label>
                <input required type="number" min="1" max="12" name="Month" value={formData.Month} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex justify-center items-center gap-2 disabled:bg-blue-400"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : "Run AI Prediction"}
            </button>
          </form>

          {error && (
            <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
              <p className="font-medium">Error running prediction</p>
              <p className="text-sm">{error}</p>
            </div>
          )}

          {result !== null && !error && (
            <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
              <div>
                <p className="text-green-800 font-medium text-lg">Predicted Groundwater Level</p>
                <p className="text-sm text-green-600 mt-1">Based on XGBoost Pipeline</p>
              </div>
              <div className="text-3xl font-bold text-green-700">
                {result.toFixed(2)} m
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
