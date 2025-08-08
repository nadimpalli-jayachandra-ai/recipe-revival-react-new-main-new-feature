import { useState } from "react";
import { Settings, MapPin, DollarSign, Globe, User, Bell, Shield, Heart, ChefHat, Calendar, Mail, Phone, Edit, Save, X } from "lucide-react";

// Currency data with locations
const CURRENCY_DATA = {
  "India": {
    currency: "INR",
    symbol: "₹",
    name: "Indian Rupee"
  },
  "United States": {
    currency: "USD",
    symbol: "$",
    name: "US Dollar"
  },
  "United Kingdom": {
    currency: "GBP",
    symbol: "£",
    name: "British Pound"
  },
  "European Union": {
    currency: "EUR",
    symbol: "€",
    name: "Euro"
  },
  "Canada": {
    currency: "CAD",
    symbol: "C$",
    name: "Canadian Dollar"
  },
  "Australia": {
    currency: "AUD",
    symbol: "A$",
    name: "Australian Dollar"
  },
  "Japan": {
    currency: "JPY",
    symbol: "¥",
    name: "Japanese Yen"
  },
  "China": {
    currency: "CNY",
    symbol: "¥",
    name: "Chinese Yuan"
  },
  "Singapore": {
    currency: "SGD",
    symbol: "S$",
    name: "Singapore Dollar"
  },
  "South Korea": {
    currency: "KRW",
    symbol: "₩",
    name: "South Korean Won"
  },
  "Brazil": {
    currency: "BRL",
    symbol: "R$",
    name: "Brazilian Real"
  },
  "Mexico": {
    currency: "MXN",
    symbol: "$",
    name: "Mexican Peso"
  },
  "Russia": {
    currency: "RUB",
    symbol: "₽",
    name: "Russian Ruble"
  },
  "South Africa": {
    currency: "ZAR",
    symbol: "R",
    name: "South African Rand"
  },
  "Switzerland": {
    currency: "CHF",
    symbol: "CHF",
    name: "Swiss Franc"
  }
};

const LOCATIONS = Object.keys(CURRENCY_DATA).sort();

const COOKING_EXPERIENCE_LEVELS = [
  { value: "BEGINNER", label: "Beginner", description: "Just starting to cook" },
  { value: "INTERMEDIATE", label: "Intermediate", description: "Some cooking experience" },
  { value: "ADVANCED", label: "Advanced", description: "Experienced cook" },
  { value: "EXPERT", label: "Expert", description: "Professional level cooking" },
];

const HOUSEHOLD_SIZES = [
  { value: 1, label: "1 person" },
  { value: 2, label: "2 people" },
  { value: 3, label: "3 people" },
  { value: 4, label: "4 people" },
  { value: 5, label: "5 people" },
  { value: 6, label: "6+ people" },
];

// Mock dietary preferences
const DIETARY_PREFERENCES = [
  { id: 1, name: "Vegetarian" },
  { id: 2, name: "Vegan" },
  { id: 3, name: "Gluten-Free" },
  { id: 4, name: "Dairy-Free" },
  { id: 5, name: "Keto" },
  { id: 6, name: "Paleo" },
  { id: 7, name: "Low-Carb" },
  { id: 8, name: "Halal" },
  { id: 9, name: "Kosher" },
  { id: 10, name: "Nut-Free" },
];

// Simple UI Components
const Card = ({ children, className = "" }) => (
  <div className={`rounded-lg border bg-white shadow-sm ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-xl font-semibold leading-none tracking-tight ${className}`}>
    {children}
  </h3>
);

const CardDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-gray-500 ${className}`}>
    {children}
  </p>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = "default", size = "default", disabled = false, className = "", ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 bg-transparent hover:bg-gray-50",
    ghost: "hover:bg-gray-100 hover:text-gray-900"
  };
  const sizes = {
    default: "h-10 py-2 px-4",
    sm: "h-9 px-3 text-sm"
  };
  
  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

const Input = ({ className = "", ...props }) => (
  <input
    className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Label = ({ children, htmlFor, className = "" }) => (
  <label htmlFor={htmlFor} className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}>
    {children}
  </label>
);

const Select = ({ children, value, onValueChange }) => {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 appearance-none"
      >
        {children}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
        </svg>
      </div>
    </div>
  );
};

const SelectItem = ({ children, value }) => (
  <option value={value}>{children}</option>
);

const Switch = ({ checked, onCheckedChange, id }) => (
  <label htmlFor={id} className="inline-flex items-center cursor-pointer">
    <input
      type="checkbox"
      id={id}
      checked={checked}
      onChange={(e) => onCheckedChange(e.target.checked)}
      className="sr-only"
    />
    <div className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-blue-600' : 'bg-gray-200'}`}>
      <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </div>
  </label>
);

const Badge = ({ children, variant = "default", className = "" }) => {
  const variants = {
    default: "bg-blue-100 text-blue-800",
    secondary: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800"
  };
  
  return (
    <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};

const Textarea = ({ className = "", ...props }) => (
  <textarea
    className={`flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Separator = ({ className = "" }) => (
  <div className={`border-t border-gray-200 ${className}`} />
);

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState({
    // Profile Settings
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    dateOfBirth: "1990-05-15",
    location: "New York, NY",
    bio: "Passionate home cook who loves experimenting with new recipes and ingredients. Always looking to improve my culinary skills!",
    cookingExperience: "INTERMEDIATE",
    householdSize: 3,
    dietaryPreferences: [1, 3, 5], // IDs of dietary preferences
    
    // General Settings
    appLocation: "India",
    currency: "INR",
    language: "English",
    timezone: "Asia/Kolkata",
    
    // Notification Settings
    emailNotifications: true,
    pushNotifications: true,
    weeklyReports: false,
    inventoryAlerts: true,
    mealReminders: true,
    expiryAlerts: true,
    
    // Privacy Settings
    profileVisibility: "private",
    dataSharing: false,
    analytics: true
  });

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy", icon: Shield }
  ];

  const handleLocationChange = (newLocation) => {
    const currencyData = CURRENCY_DATA[newLocation];
    setSettings(prev => ({
      ...prev,
      appLocation: newLocation,
      currency: currencyData.currency
    }));
  };

  const handleSave = () => {
    alert(`Settings saved successfully!\n\nLocation: ${settings.appLocation}\nCurrency: ${settings.currency} (${CURRENCY_DATA[settings.appLocation].symbol})`);
  };

  const getDietaryPreferenceNames = () => {
    return DIETARY_PREFERENCES
      .filter(diet => settings.dietaryPreferences.includes(diet.id))
      .map(diet => diet.name);
  };

  const getCookingExperienceLabel = (level) => {
    return COOKING_EXPERIENCE_LEVELS.find(l => l.value === level)?.label || level;
  };

  const getHouseholdSizeLabel = (size) => {
    return HOUSEHOLD_SIZES.find(h => h.value === size)?.label || `${size} people`;
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "general":
        return (
          <div className="space-y-6">
            {/* Profile Information */}
            <div>
              <h3 className="text-lg font-medium mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={settings.firstName}
                    onChange={(e) => setSettings(prev => ({ ...prev, firstName: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={settings.lastName}
                    onChange={(e) => setSettings(prev => ({ ...prev, lastName: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={settings.phone}
                    onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={settings.dateOfBirth}
                    onChange={(e) => setSettings(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={settings.location}
                    onChange={(e) => setSettings(prev => ({ ...prev, location: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cookingExperience">Cooking Experience</Label>
                  <Select
                    value={settings.cookingExperience}
                    onValueChange={(value) => setSettings(prev => ({ ...prev, cookingExperience: value }))}
                  >
                    {COOKING_EXPERIENCE_LEVELS.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="householdSize">Household Size</Label>
                  <Select
                    value={settings.householdSize.toString()}
                    onValueChange={(value) => setSettings(prev => ({ ...prev, householdSize: parseInt(value) }))}
                  >
                    {HOUSEHOLD_SIZES.map((size) => (
                      <SelectItem key={size.value} value={size.value.toString()}>
                        {size.label}
                      </SelectItem>
                    ))}
                  </Select>
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={settings.bio}
                  onChange={(e) => setSettings(prev => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell us about yourself..."
                  rows={3}
                />
              </div>
            </div>

            <Separator className="my-6" />

            {/* Dietary Preferences */}
            <div>
              <h3 className="text-lg font-medium mb-4">Dietary Preferences</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DIETARY_PREFERENCES.map((diet) => (
                  <div key={diet.id} className="flex items-center space-x-2">
                    <Switch
                      id={`diet-${diet.id}`}
                      checked={settings.dietaryPreferences.includes(diet.id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSettings(prev => ({
                            ...prev,
                            dietaryPreferences: [...prev.dietaryPreferences, diet.id]
                          }));
                        } else {
                          setSettings(prev => ({
                            ...prev,
                            dietaryPreferences: prev.dietaryPreferences.filter(id => id !== diet.id)
                          }));
                        }
                      }}
                    />
                    <Label htmlFor={`diet-${diet.id}`} className="text-sm">
                      {diet.name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Regional Settings */}
            <div>
              <h3 className="text-lg font-medium mb-4">Regional Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="appLocation">App Location</Label>
                  <Select
                    value={settings.appLocation}
                    onValueChange={handleLocationChange}
                  >
                    {LOCATIONS.map(location => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </Select>
                  <p className="text-xs text-gray-500">Your primary location affects currency and regional settings</p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      value={`${settings.currency} (${CURRENCY_DATA[settings.appLocation].symbol})`}
                      disabled
                      className="flex-1"
                    />
                    <Badge variant="success">Auto-selected</Badge>
                  </div>
                  <p className="text-xs text-gray-500">Currency is automatically set based on your location</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-medium mb-4">Currency Preview</h3>
              <Card className="bg-gray-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <DollarSign className="h-8 w-8 text-blue-600" />
                      <div>
                        <p className="font-medium">{CURRENCY_DATA[settings.appLocation].name}</p>
                        <p className="text-sm text-gray-500">Selected Currency</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{CURRENCY_DATA[settings.appLocation].symbol}</p>
                      <p className="text-sm text-gray-500">{settings.currency}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm font-medium mb-2">Example Prices:</p>
                    <div className="flex justify-between text-sm">
                      <span>Milk (1L)</span>
                      <span className="font-medium">{CURRENCY_DATA[settings.appLocation].symbol}45</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Bread (1 loaf)</span>
                      <span className="font-medium">{CURRENCY_DATA[settings.appLocation].symbol}25</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Rice (1kg)</span>
                      <span className="font-medium">{CURRENCY_DATA[settings.appLocation].symbol}80</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-medium mb-4">Other Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Select
                    value={settings.language}
                    onValueChange={(value) => setSettings(prev => ({ ...prev, language: value }))}
                  >
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                    <SelectItem value="Spanish">Spanish</SelectItem>
                    <SelectItem value="French">French</SelectItem>
                    <SelectItem value="German">German</SelectItem>
                    <SelectItem value="Chinese">Chinese</SelectItem>
                    <SelectItem value="Japanese">Japanese</SelectItem>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={settings.timezone}
                    onValueChange={(value) => setSettings(prev => ({ ...prev, timezone: value }))}
                  >
                    <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                    <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                    <SelectItem value="Europe/London">Europe/London (GMT)</SelectItem>
                    <SelectItem value="Asia/Tokyo">Asia/Tokyo (JST)</SelectItem>
                    <SelectItem value="Australia/Sydney">Australia/Sydney (AEST)</SelectItem>
                  </Select>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Profile Summary */}
            <div>
              <h3 className="text-lg font-medium mb-4">Profile Summary</h3>
              <Card className="bg-gray-50">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{settings.firstName} {settings.lastName}</h4>
                      <p className="text-sm text-gray-500">{settings.email}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Cooking Level:</span>
                      <Badge className="ml-2">{getCookingExperienceLabel(settings.cookingExperience)}</Badge>
                    </div>
                    <div>
                      <span className="font-medium">Household:</span>
                      <span className="ml-2">{getHouseholdSizeLabel(settings.householdSize)}</span>
                    </div>
                    <div>
                      <span className="font-medium">Location:</span>
                      <span className="ml-2">{settings.location}</span>
                    </div>
                    <div>
                      <span className="font-medium">Dietary:</span>
                      <span className="ml-2">{getDietaryPreferenceNames().length} preferences</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-gray-500">Receive notifications via email</p>
                  </div>
                  <Switch
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, emailNotifications: checked }))}
                    id="emailNotifications"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-gray-500">Receive push notifications</p>
                  </div>
                  <Switch
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, pushNotifications: checked }))}
                    id="pushNotifications"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Weekly Reports</p>
                    <p className="text-sm text-gray-500">Get weekly inventory reports</p>
                  </div>
                  <Switch
                    checked={settings.weeklyReports}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, weeklyReports: checked }))}
                    id="weeklyReports"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Inventory Alerts</p>
                    <p className="text-sm text-gray-500">Get alerts for low stock items</p>
                  </div>
                  <Switch
                    checked={settings.inventoryAlerts}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, inventoryAlerts: checked }))}
                    id="inventoryAlerts"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Meal Reminders</p>
                    <p className="text-sm text-gray-500">Get reminded about planned meals</p>
                  </div>
                  <Switch
                    checked={settings.mealReminders}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, mealReminders: checked }))}
                    id="mealReminders"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Expiry Alerts</p>
                    <p className="text-sm text-gray-500">Get notified about expiring items</p>
                  </div>
                  <Switch
                    checked={settings.expiryAlerts}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, expiryAlerts: checked }))}
                    id="expiryAlerts"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case "privacy":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">Privacy Settings</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="profileVisibility">Profile Visibility</Label>
                  <Select
                    value={settings.profileVisibility}
                    onValueChange={(value) => setSettings(prev => ({ ...prev, profileVisibility: value }))}
                  >
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="friends">Friends Only</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Data Sharing</p>
                    <p className="text-sm text-gray-500">Allow sharing of anonymized data</p>
                  </div>
                  <Switch
                    checked={settings.dataSharing}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, dataSharing: checked }))}
                    id="dataSharing"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Analytics</p>
                    <p className="text-sm text-gray-500">Help improve the app with usage analytics</p>
                  </div>
                  <Switch
                    checked={settings.analytics}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, analytics: checked }))}
                    id="analytics"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Settings & Profile</h1>
            <p className="text-gray-500">
              Manage your account settings, profile, and preferences
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{settings.appLocation}</span>
            <Badge>{settings.currency}</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-0">
                <div className="space-y-1">
                  {tabs.map((tab) => {
                    const IconComponent = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors ${
                          activeTab === tab.id
                            ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <IconComponent className="h-4 w-4" />
                        <span className="text-sm font-medium">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {(() => {
                    const ActiveIcon = tabs.find(tab => tab.id === activeTab)?.icon;
                    return ActiveIcon ? <ActiveIcon className="h-5 w-5" /> : null;
                  })()}
                  <span>{tabs.find(tab => tab.id === activeTab)?.label}</span>
                </CardTitle>
                <CardDescription>
                  {activeTab === "general" && "Manage your personal information, dietary preferences, and regional settings"}
                  {activeTab === "notifications" && "Control how you receive notifications"}
                  {activeTab === "privacy" && "Manage your privacy and data settings"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {renderTabContent()}
                
                <div className="flex justify-end space-x-2 mt-8 pt-6 border-t">
                  <Button variant="outline">
                    Reset to Default
                  </Button>
                  <Button onClick={handleSave}>
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
