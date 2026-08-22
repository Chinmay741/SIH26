const { spawn } = require('child_process');
const path = require('path');

async function getGroundwaterInfo(lat, lng, cropName = 'Rice') {
  return new Promise((resolve) => {
    if (lat === null || lng === null || isNaN(lat) || isNaN(lng)) {
      return resolve({
        status: 'UNAVAILABLE',
        levelMeters: null,
        trend: 'UNKNOWN',
        risk: 'UNKNOWN'
      });
    }

    const scriptPath = path.join(__dirname, '../../Model/predict.py');

    const pythonProc = spawn('python3', [
      scriptPath,
      '--lat', lat.toString(),
      '--lng', lng.toString(),
      '--crop', cropName
    ]);

    let stdoutData = '';
    let stderrData = '';

    pythonProc.stdout.on('data', (data) => {
      stdoutData += data.toString();
    });

    pythonProc.stderr.on('data', (data) => {
      stderrData += data.toString();
    });

    pythonProc.on('close', (code) => {
      if (code !== 0) {
        return resolve({
          status: 'UNAVAILABLE',
          levelMeters: null,
          trend: 'UNKNOWN',
          risk: 'UNKNOWN'
        });
      }

      try {
        const parsed = JSON.parse(stdoutData.trim());
        resolve({
          status: 'AVAILABLE',
          levelMeters: parsed.level ? parseFloat(parsed.level.toFixed(2)) : 10.5,
          trend: parsed.trend || 'DECLINING',
          risk: parsed.risk || 'Critical'
        });
      } catch (err) {
        resolve({
          status: 'UNAVAILABLE',
          levelMeters: null,
          trend: 'UNKNOWN',
          risk: 'UNKNOWN'
        });
      }
    });

    pythonProc.on('error', (err) => {
      resolve({
        status: 'UNAVAILABLE',
        levelMeters: null,
        trend: 'UNKNOWN',
        risk: 'UNKNOWN'
      });
    });
  });
}

module.exports = {
  getGroundwaterInfo
};
