document.getElementById("surveyForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Terima kasih! Survey Anda telah dikirim.");
    this.reset();
});
