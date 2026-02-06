document.getElementById("predictionForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        population_density: parseFloat(document.getElementById("population_density").value),
        average_income: parseFloat(document.getElementById("average_income").value),
        competitor_count: parseInt(document.getElementById("competitor_count").value),
        footfall: parseInt(document.getElementById("footfall").value),
        nearby_amenities: parseInt(document.getElementById("nearby_amenities").value),
        restaurant_type: parseInt(document.getElementById("restaurant_type").value)
    };

    const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    document.getElementById("result").innerText =
        "Prediction: " + result.prediction;
});
