let isTracking = false;

const ui = {
	startButton: null,
	stopButton: null,
	statusText: null,
	xValue: null,
	yValue: null,
	errorText: null,
	gazeDot: null,
};

function setStatus(text) {
	if (ui.statusText) ui.statusText.textContent = text;
}

function setError(text) {
	if (ui.errorText) ui.errorText.textContent = text || '';
}

function bindUi() {
	ui.startButton = document.getElementById('startTracking');
	ui.stopButton = document.getElementById('stopTracking');
	ui.statusText = document.getElementById('statusText');
	ui.xValue = document.getElementById('xValue');
	ui.yValue = document.getElementById('yValue');
	ui.errorText = document.getElementById('errorText');
	ui.gazeDot = document.getElementById('gazeDot');

	if (ui.startButton) ui.startButton.addEventListener('click', () => window.startEyeTracking());
	if (ui.stopButton) ui.stopButton.addEventListener('click', () => window.stopEyeTracking());
}

window.startEyeTracking = async function startEyeTracking() {
	setError('');

	if (isTracking) {
		setStatus('Tracking sudah aktif');
		return;
	}

	if (!window.webgazer) {
		setError('WebGazer belum termuat. Pastikan script webgazer.js berhasil dipanggil.');
		setStatus('Gagal memulai');
		return;
	}

	try {
		setStatus('Memulai kamera...');

		if (window.webgazer.params) {
			window.webgazer.params.faceMeshSolutionPath = '/face_mesh';
		}

		if (typeof window.webgazer.setTracker === 'function') {
			window.webgazer.setTracker('TFFacemesh');
		}

		const gaze = window.webgazer.setGazeListener((data) => {
				if (!data) return;

				const xPrediction = Math.round(data.x);
				const yPrediction = Math.round(data.y);

				if (ui.xValue) ui.xValue.textContent = xPrediction;
				if (ui.yValue) ui.yValue.textContent = yPrediction;

				if (ui.gazeDot) {
					ui.gazeDot.classList.remove('hidden');
					ui.gazeDot.style.left = `${xPrediction}px`;
					ui.gazeDot.style.top = `${yPrediction}px`;
				}
			});

		if (typeof gaze.showVideoPreview === 'function') {
			gaze.showVideoPreview(true);
		}

		if (typeof gaze.showPredictionPoints === 'function') {
			gaze.showPredictionPoints(false);
		}

		if (typeof gaze.showVideo === 'function') {
			gaze.showVideo(true);
		}

		if (typeof gaze.showFaceOverlay === 'function') {
			gaze.showFaceOverlay(true);
		}

		if (typeof gaze.showFaceFeedbackBox === 'function') {
			gaze.showFaceFeedbackBox(true);
		}

		await gaze.begin();

		isTracking = true;
		setStatus('Tracking aktif');
	} catch (error) {
		setStatus('Gagal memulai');
		setError(error?.message || 'Tidak bisa mengakses kamera / menjalankan WebGazer.');
	}
};

window.stopEyeTracking = function stopEyeTracking() {
	setError('');

	if (!window.webgazer) {
		setStatus('WebGazer belum siap');
		return;
	}

	try {
		window.webgazer.end();
		isTracking = false;

		if (ui.gazeDot) ui.gazeDot.classList.add('hidden');
		setStatus('Tracking dihentikan');
	} catch (error) {
		setError(error?.message || 'Terjadi error saat menghentikan tracking.');
	}
};

document.addEventListener('DOMContentLoaded', bindUi);
