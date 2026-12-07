function volume_sphere() {
    const radius = Number(document.getElementById("radius").value);
    const volume = document.getElementById("volume");

    if (isNaN(radius) || radius < 0) {
        volume.value = "NaN";
        return;
    }

    const result = (4 / 3) * Math.PI * Math.pow(radius, 3);

    volume.value = result.toFixed(4);
}