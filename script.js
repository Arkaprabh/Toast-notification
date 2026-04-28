const toastbox = document.getElementById("toastbox");

function showtoast(type, msg) {

    let icon = "";
    let title = "";

    
    if (type === "success") {
        icon = "✓";
        title = "Success";
    } 
    else if (type === "error") {
        icon = "✕";
        title = "Error";
    } 
    else {
        icon = "!";
        title = "Warning";
    }

    
    const toast = document.createElement("div");
    toast.className = "toast " + type;

    
    toast.innerHTML =
        '<div class="toast-icon">' + icon + '</div>' +
        '<div class="toast-body">' +
            '<div class="toast-title">' + title + '</div>' +
            '<div class="toast-msg">' + msg + '</div>' +
        '</div>' +
        '<span class="toast-close">&times;</span>' +
        '<div class="toast-bar"></div>';

    
    toastbox.appendChild(toast);

    
    const closeBtn = toast.querySelector(".toast-close");
    closeBtn.onclick = function () {
        removeToast(toast);
    };

    
    setTimeout(function () {
        removeToast(toast);
    }, 6000);
}


function removeToast(toast) {
    if (toast) {
        toast.classList.add("hide");

        setTimeout(function () {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 4000);
    }
}