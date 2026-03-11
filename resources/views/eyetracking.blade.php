<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>WebGazer Test</title>
    @vite(['resources/css/app.css', 'resources/js/eyetracking.js'])
</head>
<body class="min-h-screen bg-slate-100 text-slate-900">
    <main class="max-w-3xl mx-auto px-6 py-10">
        <div class="bg-white rounded-xl shadow p-6 space-y-6">
            <div>
                <h1 class="text-2xl font-semibold">Percobaan WebGazer</h1>
                <p class="text-sm text-slate-600 mt-1">
                    Klik <b>Mulai Tracking</b>, izinkan kamera, lalu gerakkan mata. Titik merah akan mengikuti prediksi tatapan.
                </p>
            </div>

            <div class="flex flex-wrap gap-3">
                <button id="startTracking" class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                    Mulai Tracking
                </button>
                <button id="stopTracking" class="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-800">
                    Hentikan Tracking
                </button>
            </div>

            <div class="grid sm:grid-cols-3 gap-3 text-sm">
                <div class="rounded-lg bg-slate-50 p-3">
                    <div class="text-slate-500">Status</div>
                    <div id="statusText" class="font-semibold mt-1">Belum dimulai</div>
                </div>
                <div class="rounded-lg bg-slate-50 p-3">
                    <div class="text-slate-500">X</div>
                    <div id="xValue" class="font-semibold mt-1">-</div>
                </div>
                <div class="rounded-lg bg-slate-50 p-3">
                    <div class="text-slate-500">Y</div>
                    <div id="yValue" class="font-semibold mt-1">-</div>
                </div>
            </div>

            <p id="errorText" class="text-sm text-red-600"></p>
        </div>
    </main>

    <div id="gazeDot" class="fixed w-3 h-3 rounded-full bg-red-500 pointer-events-none hidden" style="transform: translate(-50%, -50%);"></div>

    <script src="https://webgazer.cs.brown.edu/webgazer.js"></script>
</body>
</html>
