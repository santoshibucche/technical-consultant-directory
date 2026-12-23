
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    BriefcaseBusiness,
    Building2,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

function LoginRegister() {
    const [mode, setMode] = useState("register");
    const [role, setRole] = useState("consultant");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        companyName: "",
    });

    const [extraData, setExtraData] = useState({
        phone: "",
        country: "",
        city: "",
        website: "",
        companySize: "",
        helpRequired: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleExtraChange = (e) => {
        const { name, value } = e.target;

        setExtraData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            mode === "register" &&
            formData.password !== formData.confirmPassword
        ) {
            alert("Password and Confirm Password do not match!");
            return;
        }

        console.log("Account Type:", role);
        console.log("Form Mode:", mode);
        console.log("Basic Details:", formData);
        console.log("Additional Details:", extraData);

        alert(
            `${role === "consultant" ? "Consultant" : "Client"} ${mode === "register" ? "registration" : "login"
            } form submitted successfully! Backend authentication will be connected next.`
        );
    };

    const switchMode = (selectedMode) => {
        setMode(selectedMode);
        setFormData({
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
            companyName: "",
        });
        setExtraData({
            phone: "",
            country: "",
            city: "",
            website: "",
            companySize: "",
            helpRequired: "",
        });
    };

    return (
        <>
            <Header />

            <main className="auth-page">
                <div className="auth-container">
                    <div className="auth-intro">
                        <span className="auth-tag">WELCOME TO TECHCONNECT</span>

                        <h1>
                            Connect with the right
                            <span> technology experts.</span>
                        </h1>

                        <p>
                            Join our professional community to discover opportunities,
                            connect with experts and grow your business.
                        </p>
                    </div>

                    <div className="auth-card">
                        <div className="auth-heading">
                            <h2>
                                {mode === "register" ? "Create your account" : "Welcome back"}
                            </h2>
                            <p>
                                {mode === "register"
                                    ? "Enter your details to get started."
                                    : "Login to continue to your account."}
                            </p>
                        </div>

                        <div className="auth-tabs">
                            <button
                                type="button"
                                className={mode === "login" ? "active" : ""}
                                onClick={() => switchMode("login")}
                            >
                                Login
                            </button>

                            <button
                                type="button"
                                className={mode === "register" ? "active" : ""}
                                onClick={() => switchMode("register")}
                            >
                                Register
                            </button>
                        </div>

                        <div className="role-heading">
                            <p>I want to continue as</p>
                        </div>

                        <div className="role-selection">
                            <button
                                type="button"
                                className={`role-card ${role === "consultant" ? "selected" : ""
                                    }`}
                                onClick={() => setRole("consultant")}
                            >
                                <BriefcaseBusiness size={23} />
                                <span>Consultant</span>
                                <small>Offer your expertise</small>
                            </button>

                            <button
                                type="button"
                                className={`role-card ${role === "client" ? "selected" : ""
                                    }`}
                                onClick={() => setRole("client")}
                            >
                                <Building2 size={23} />
                                <span>Client</span>
                                <small>Find expert consultants</small>
                            </button>
                        </div>

                        <form className="auth-form" onSubmit={handleSubmit}>
                            {mode === "register" && (
                                <>
                                    {!(mode === "register" && role === "client") && (
                                        <div className="auth-field">
                                            <label>Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Enter your email address"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    )}

                                    {role === "client" && (
                                        <div className="auth-field">
                                            <label>Company Name</label>
                                            <input
                                                type="text"
                                                name="companyName"
                                                placeholder="Enter your company name"
                                                value={formData.companyName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    )}

                                    {role === "consultant" ? (
                                        <>
                                            <div className="auth-field">
                                                <label>Phone Number</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="Enter phone number"
                                                    value={extraData.phone}
                                                    onChange={handleExtraChange}
                                                    required
                                                />
                                            </div>

                                            <div className="auth-field">
                                                <label>Country</label>
                                                <input
                                                    type="text"
                                                    name="country"
                                                    placeholder="Enter your country"
                                                    value={extraData.country}
                                                    onChange={handleExtraChange}
                                                    required
                                                />
                                            </div>

                                            <div className="auth-field">
                                                <label>City</label>
                                                <input
                                                    type="text"
                                                    name="city"
                                                    placeholder="Enter your city"
                                                    value={extraData.city}
                                                    onChange={handleExtraChange}
                                                    required
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="auth-field">
                                                <label>Company Website</label>
                                                <input
                                                    type="url"
                                                    name="website"
                                                    placeholder="https://example.com"
                                                    value={extraData.website}
                                                    onChange={handleExtraChange}
                                                />
                                            </div>

                                            <div className="auth-field">
                                                <label>Work Email</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    placeholder="Enter your work email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="auth-field">
                                                <label>Phone Number</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="Enter phone number"
                                                    value={extraData.phone}
                                                    onChange={handleExtraChange}
                                                    required
                                                />
                                            </div>

                                            <div className="auth-field">
                                                <label>Country</label>
                                                <input
                                                    type="text"
                                                    name="country"
                                                    placeholder="Enter your country"
                                                    value={extraData.country}
                                                    onChange={handleExtraChange}
                                                    required
                                                />
                                            </div>

                                            <div className="auth-field">
                                                <label>Company Size</label>
                                                <select
                                                    name="companySize"
                                                    value={extraData.companySize}
                                                    onChange={handleExtraChange}
                                                    required
                                                >
                                                    <option value="">Select company size</option>
                                                    <option value="1-10">1–10 Employees</option>
                                                    <option value="11-50">11–50 Employees</option>
                                                    <option value="51-200">51–200 Employees</option>
                                                    <option value="201-500">201–500 Employees</option>
                                                    <option value="500+">500+ Employees</option>
                                                </select>
                                            </div>

                                            <div className="auth-field">
                                                <label>What do you need help with?</label>
                                                <textarea
                                                    name="helpRequired"
                                                    placeholder="Describe your technology requirements..."
                                                    value={extraData.helpRequired}
                                                    onChange={handleExtraChange}
                                                    required
                                                />
                                            </div>
                                        </>
                                    )}
                                </>
                            )}

                            <div className="auth-field">
                                <label>{mode === "register" && role === "client" ? "Account Email" : "Email Address"}</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label>Password</label>
                                <div className="password-input">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        minLength={6}
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                    </button>
                                </div>
                            </div>

                            {mode === "register" && (
                                <div className="auth-field">
                                    <label>Confirm Password</label>
                                    <div className="password-input">
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            name="confirmPassword"
                                            placeholder="Confirm your password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            minLength={6}
                                            required
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(!showConfirmPassword)
                                            }
                                            aria-label="Toggle confirm password visibility"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff size={19} />
                                            ) : (
                                                <Eye size={19} />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {mode === "login" && (
                                <div className="forgot-password">
                                    <Link to="/contact">Forgot Password?</Link>
                                </div>
                            )}

                            <button type="submit" className="auth-submit">
                                {mode === "register" ? "Create Account" : "Login to Account"}
                                <ArrowRight size={18} />
                            </button>
                        </form>

                        <p className="auth-switch">
                            {mode === "register"
                                ? "Already have an account?"
                                : "Don't have an account?"}{" "}
                            <button
                                type="button"
                                onClick={() =>
                                    switchMode(mode === "register" ? "login" : "register")
                                }
                            >
                                {mode === "register" ? "Login" : "Register"}
                            </button>
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default LoginRegister;
