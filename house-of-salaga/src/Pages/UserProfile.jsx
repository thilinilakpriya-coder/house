import React, { useState } from "react";
import './UserProfile.css';


const UserProfile = () => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display text-[#2D2D2D] dark:text-gray-200 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="w-full bg-background-light dark:bg-background-dark/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 text-[#1c180d] dark:text-gray-100">
                <span className="material-symbols-outlined text-primary text-3xl">
                 
                </span>
                <h2 className="text-lg font-bold">House of Salaga</h2>
              </div>
              <nav className="hidden md:flex items-center gap-9">
                <a className="text-sm hover:text-primary" href="#">
                  New Arrivals
                </a>
                <a className="text-sm hover:text-primary" href="#">
                  Clothing
                </a>
                <a className="text-sm hover:text-primary" href="#">
                  Accessories
                </a>
                <a className="text-sm hover:text-primary" href="#">
                  Sale
                </a>
              </nav>
            </div>
            {/* Right */}
            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  search
                </span>
                <input
                  className="form-input rounded-lg bg-gray-100 dark:bg-gray-800/50 h-10 pl-10 pr-4"
                  placeholder=""
                />
              </div>
             
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC3DdW1AhxMyHom3wadfpwbxVixLOxiiQxEyeyth8C8gPHYeRlYBxxfhTXQqsy905tdDQEqynUhvCFqXhRdPYVDnQhGdqyURTxkBSCwBy-9zAFMBgIkHfcskBr6wKy_U0xLvGtXN5hEVWrdSAd0dpefdo7L1AXCgeElsxcexBk8dGMSRcCxosbn67nYYoy2NU_NS18eyjT6QRGoUEGdsjMbp5z9R3q6rxFPxBSc7qBE7TmtINfBwanYf_kNxufVgTJR1lCUk2PHSGM")',
                }}
              ></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 justify-center px-4 sm:px-6 lg:px-8 py-10">
        <div className="w-full max-w-4xl flex flex-col gap-8">
          <h1 className="text-4xl font-black">My Profile</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Profile + Stats */}
            <div className="flex flex-col gap-8">
              {/* Profile Card */}
              <div className="bg-white dark:bg-background-dark rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 flex flex-col items-center gap-4">
                <div
                  className="bg-center bg-no-repeat bg-cover rounded-full h-24 w-24"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBbEbhDQgrD9BBxy7XP2HRr0GaI7lJiGzcc4vIyXMcXF-h1y3lSSFOd0ctA4aKDK5iCMpKAtw3kCiuO4dV4trfqDrCekV5X0cLn0BIebCiS_CVACDqQKJqgU-tyXq7IUZFKVYb57EBrMvZG8nfY8Y5BiqQrl-oH9XE6FQAenYccwYgN4_SUDnTXvHvrjl6l3pOecvDge2cORmbnIMtydX8z5EMF3LjF_fhnITq56gRGeCvkKNA_eP5W6z4d8oCgUwqOJcUFEDNhxL0")',
                  }}
                ></div>
                <div className="text-center">
                  <p className="text-xl font-bold">Kavindu</p>
                  <p className="text-sm text-gray-400">kavindu@email.com</p>
                </div>
              </div>
              {/* Activity Stats */}
              <div className="bg-white dark:bg-background-dark rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-4">
                <h2 className="text-lg font-bold mb-3 px-2">My Activity</h2>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <div className="flex flex-col items-center gap-2 border p-4 rounded-lg">
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-sm text-gray-400">Orders</p>
                  </div>
                  <div className="flex flex-col items-center gap-2 border p-4 rounded-lg">
                    <p className="text-2xl font-bold">8</p>
                    <p className="text-sm text-gray-400">Wishlist</p>
                  </div>
                  <div className="flex flex-col items-center gap-2 border p-4 rounded-lg">
                    <p className="text-2xl font-bold">4</p>
                    <p className="text-sm text-gray-400">Reviews</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Right Column: Form */}
            <div className="lg:col-span-2 bg-white dark:bg-background-dark rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">
              <div className="flex justify-between items-center pb-5 border-b mb-6">
                <h2 className="text-xl font-bold">Personal Details</h2>
                <button className="flex items-center gap-2 text-primary font-semibold">
                  <span className="material-symbols-outlined text-base">edit</span>
                  Edit Profile
                </button>
              </div>
              <form className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label>First Name</label>
                    <input
                      type="text"
                      disabled
                      className="form-input w-full rounded-lg bg-gray-100 dark:bg-gray-800/50"
                      value="Kavindu"
                    />
                  </div>
                  <div>
                    <label>Last Name</label>
                    <input
                      type="text"
                      disabled
                      className="form-input w-full rounded-lg bg-gray-100 dark:bg-gray-800/50"
                      value="Abey"
                    />
                  </div>
                </div>
                <div>
                  <label>Email</label>
                  <input
                    type="email"
                    disabled
                    className="form-input w-full rounded-lg bg-gray-100 dark:bg-gray-800/50"
                    value="kavindu@email.com"
                  />
                </div>
                <div>
                  <label>Phone</label>
                  <input
                    type="tel"
                    disabled
                    className="form-input w-full rounded-lg bg-gray-100 dark:bg-gray-800/50"
                    value="+1 234 567 890"
                  />
                </div>
                <div>
                  <label>Password</label>
                  {/* modern lock icon inside the input with show/hide toggle */}
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      lock
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      disabled
                      className="form-input w-full rounded-lg bg-gray-100 dark:bg-gray-800/50 pl-10 pr-10"
                      value={showPassword ? "password123" : "••••••••"}
                      aria-label="Password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      <span className="material-symbols-outlined">
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button className="px-6 py-2.5 bg-primary font-bold rounded-lg">
                    Save Changes
                  </button>
                  <button className="px-6 py-2.5 bg-transparent text-gray-500 rounded-lg hover:bg-gray-100">
                    Logout
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserProfile;