function validateForm() {
    var errorMsg = document.getElementById("error-msg");
    errorMsg.style.display = "none";
    errorMsg.innerHTML = "";
    
    var country = document.getElementById("country").value;
    if (country == "default") {
        showError("Lütfen geçerli bir ülke seçiniz.");
        return false;
    }

    var interests = document.getElementsByName("interests");
    var isInterestSelected = false;
    
    for (var i = 0; i < interests.length; i++) {
        if (interests[i].checked) {
            isInterestSelected = true;
            break;
        }
    }

    if (!isInterestSelected) {
        showError("Lütfen en az bir ilgi alanı seçiniz.");
        return false;
    }

    var terms = document.getElementById("terms");
    if (!terms.checked) {
        showError("Kayıt olabilmek için kullanım koşullarını kabul etmelisiniz.");
        return false;
    }

    alert("Kayıt başarıyla oluşturuldu! Form Backend'e gönderilmeye hazır.");
    return true;
}

function showError(message) {
    var errorDiv = document.getElementById("error-msg");
    errorDiv.innerHTML = "⚠️ " + message;
    errorDiv.style.display = "block";
}

function hideError() {
    document.getElementById("error-msg").style.display = "none";
}