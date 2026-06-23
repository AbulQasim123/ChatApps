$(document).ready(function () {
    // Toggle between login and register
    let isLogin = true;

    $("#toggleBtn").on("click", function () {
        isLogin = !isLogin;
        $(this).text(isLogin ? "Register" : "Login");
        $("#toggleText").text(isLogin ? "Don't have an account?" : "Already have an account?");
        $("#nameField").toggleClass("hidden");
        $("#profileField").toggleClass("hidden", isLogin);
        $("#authForm button").text(isLogin ? "Login" : "Register");
    });

    // jQuery Validate rules
    $("#authForm").validate({
        rules: {
            name: {
                required: {
                    depends: function () {
                        return !isLogin; // only required in register mode
                    }
                },
                maxlength: 30
            },
            email: {
                required: true,
                email: true,
                maxlength: 100
            },
            password: {
                required: true,
                minlength: 6
            }
        },
        messages: {
            name: {
                required: "Please enter your name",
                maxlength: "Name cannot exceed 30 characters"
            },
            email: {
                required: "Email is required",
                email: "Enter a valid email",
                maxlength: "Email must not exceed 100 characters"
            },
            password: {
                required: "Password is required",
                minlength: "Password must be at least 6 characters long"
            }
        },
        errorPlacement: function (error, element) {
            const id = element.attr("id");
            $(`#error-${id}`).text(error.text());
        },
        success: function (label, element) {
            const id = $(element).attr("id");
            $(`#error-${id}`).text("");
        },
        submitHandler: function () {
            submitAuthForm();
        }
    });

    function submitAuthForm() {
        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const password = $("#password").val();
        const file = $("#profile")[0].files[0];

        // Updated endpoint to include /chat prefix for Nginx proxy
        const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";

        if (isLogin) {
            $.ajax({
                url: endpoint,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify({ email, password }),
                success: handleResponse,
                error: handleError,
            });
        } else {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("email", email);
            formData.append("password", password);
            if (file) formData.append("profile", file);

            $.ajax({
                url: endpoint,
                method: "POST",
                data: formData,
                processData: false,
                contentType: false,
                success: handleResponse,
                error: handleError,
            });
        }
    }

    function handleResponse(data) {
        if (!data.success) {
            if (data.errors) {
                for (let field in data.errors) {
                    $(`#error-${field}`).text(data.errors[field]);
                }
            } else {
                toastr.error(data.message || "Something went wrong.");
            }
            return;
        }

        if (isLogin) {
            toastr.success("Login successful");
            localStorage.setItem("token", data.token);
            localStorage.setItem("username", data.user.name);
            localStorage.setItem("userId", data.user._id);
            setTimeout(() => window.location.href = "/dashboard.html", 1000);
        } else {
            toastr.success("Registered successfully. Please login.");
            $("#toggleBtn").click(); // switch to login
        }
    }

    function handleError(xhr) {
        const res = xhr.responseJSON;
        if (res?.errors) {
            for (let key in res.errors) {
                $(`#error-${key}`).text(res.errors[key]);
            }
        } else {
            toastr.error(res?.message || "Error connecting to server");
        }
    }

});
