import { useState } from "react";
import { Plus, Search, Filter, Edit, Trash2, Eye, Package, MapPin } from "lucide-react";

// Mock data to simulate your storage service
const mockStorageLocations = [
  {
    id: 1,
    name: "Main Pantry",
    description: "Large pantry for dry goods and canned items",
    location_type: "PANTRY",
    capacity: 100,
    temperature_zone: "ROOM_TEMPERATURE",
    is_active: true,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    name: "Main Refrigerator",
    description: "Primary refrigerator for fresh produce and dairy",
    location_type: "REFRIGERATOR",
    capacity: 75,
    temperature_zone: "COLD",
    is_active: true,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z"
  },
  {
    id: 3,
    name: "Deep Freezer",
    description: "Chest freezer for long-term storage",
    location_type: "FREEZER",
    capacity: 50,
    temperature_zone: "FROZEN",
    is_active: true,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z"
  },
  {
    id: 4,
    name: "Spice Cabinet",
    description: "Upper cabinet for spices and seasonings",
    location_type: "CABINET",
    capacity: 30,
    temperature_zone: "ROOM_TEMPERATURE",
    is_active: false,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z"
  }
];

const LOCATION_TYPES = [
  { value: "PANTRY", label: "Pantry" },
  { value: "REFRIGERATOR", label: "Refrigerator" },
  { value: "FREEZER", label: "Freezer" },
  { value: "CABINET", label: "Cabinet" },
  { value: "CELLAR", label: "Cellar" },
  { value: "SHELF", label: "Shelf" },
  { value: "DRAWER", label: "Drawer" },
];

const TEMPERATURE_ZONES = [
  { value: "ROOM_TEMPERATURE", label: "Room Temperature" },
  { value: "COLD", label: "Cold" },
  { value: "FROZEN", label: "Frozen" },
  { value: "COOL", label: "Cool" },
  { value: "WARM", label: "Warm" },
];

// Simple Button component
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

// Simple Input component
const Input = ({ className = "", ...props }) => (
  <input
    className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

// Simple Card components
const Card = ({ children, className = "" }) => (
  <div className={`rounded-lg border bg-white text-gray-950 shadow-sm ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-2xl font-semibold leading-none tracking-tight ${className}`}>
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

// Simple Badge component
const Badge = ({ children, variant = "default", className = "" }) => {
  const variants = {
    default: "bg-blue-100 text-blue-800",
    secondary: "bg-gray-100 text-gray-800"
  };
  
  return (
    <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};

// Simple Select components
const Select = ({ children, value, onValueChange }) => {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        {children}
      </select>
    </div>
  );
};

const SelectItem = ({ children, value }) => (
  <option value={value}>{children}</option>
);

// Simple Table components
const Table = ({ children, className = "" }) => (
  <div className="w-full overflow-auto">
    <table className={`w-full caption-bottom text-sm ${className}`}>
      {children}
    </table>
  </div>
);

const TableHeader = ({ children }) => (
  <thead className="border-b">
    {children}
  </thead>
);

const TableBody = ({ children }) => (
  <tbody className="[&_tr:last-child]:border-0">
    {children}
  </tbody>
);

const TableRow = ({ children, className = "" }) => (
  <tr className={`border-b transition-colors hover:bg-gray-50 ${className}`}>
    {children}
  </tr>
);

const TableHead = ({ children, className = "" }) => (
  <th className={`h-12 px-4 text-left align-middle font-medium text-gray-500 ${className}`}>
    {children}
  </th>
);

const TableCell = ({ children, className = "" }) => (
  <td className={`p-4 align-middle ${className}`}>
    {children}
  </td>
);

// Simple Label component
const Label = ({ children, htmlFor, className = "" }) => (
  <label htmlFor={htmlFor} className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}>
    {children}
  </label>
);

// Simple Dialog components
const Dialog = ({ children, open, onOpenChange }) => {
  if (!open) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={() => onOpenChange(false)} />
      <div className="relative bg-white rounded-lg shadow-lg max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

const DialogHeader = ({ children, className = "" }) => (
  <div className={`flex flex-col space-y-1.5 text-center sm:text-left p-6 ${className}`}>
    {children}
  </div>
);

const DialogTitle = ({ children, className = "" }) => (
  <h2 className={`text-lg font-semibold leading-none tracking-tight ${className}`}>
    {children}
  </h2>
);

const DialogDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-gray-500 ${className}`}>
    {children}
  </p>
);

const DialogContent = ({ children, className = "" }) => (
  <div className={`${className}`}>
    {children}
  </div>
);

// Simple Textarea component
const Textarea = ({ className = "", ...props }) => (
  <textarea
    className={`flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

// Simple Switch component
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

// Toast function (simple alert replacement)
const toast = {
  success: (message) => alert(`✅ ${message}`),
  error: (message) => alert(`❌ ${message}`)
};

export default function StorageLocationsPage() {
  const [storageLocations, setStorageLocations] = useState(mockStorageLocations);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedTemperature, setSelectedTemperature] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const handleCreateLocation = (data) => {
    const newLocation = {
      ...data,
      id: Math.max(...storageLocations.map(l => l.id)) + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setStorageLocations([...storageLocations, newLocation]);
    toast.success("Storage location created successfully");
    setIsCreateDialogOpen(false);
  };

  const handleUpdateLocation = (id, data) => {
    setStorageLocations(locations =>
      locations.map(location =>
        location.id === id
          ? { ...location, ...data, updated_at: new Date().toISOString() }
          : location
      )
    );
    toast.success("Storage location updated successfully");
    setIsEditDialogOpen(false);
  };

  const handleDeleteLocation = (id) => {
    if (confirm("Are you sure you want to delete this storage location?")) {
      setStorageLocations(locations => locations.filter(location => location.id !== id));
      toast.success("Storage location deleted successfully");
    }
  };

  const handleViewLocation = (location) => {
    setSelectedLocation(location);
    setIsViewDialogOpen(true);
  };

  const handleEditLocation = (location) => {
    setSelectedLocation(location);
    setIsEditDialogOpen(true);
  };

  const filteredLocations = storageLocations.filter((location) => {
    const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !selectedType || location.location_type === selectedType;
    const matchesTemperature = !selectedTemperature || location.temperature_zone === selectedTemperature;
    
    return matchesSearch && matchesType && matchesTemperature;
  });

  const getLocationTypeColor = (type) => {
    switch (type) {
      case "PANTRY": return "bg-orange-100 text-orange-800";
      case "REFRIGERATOR": return "bg-blue-100 text-blue-800";
      case "FREEZER": return "bg-cyan-100 text-cyan-800";
      case "CABINET": return "bg-yellow-100 text-yellow-800";
      case "CELLAR": return "bg-purple-100 text-purple-800";
      case "SHELF": return "bg-green-100 text-green-800";
      case "DRAWER": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTemperatureColor = (zone) => {
    switch (zone) {
      case "ROOM_TEMPERATURE": return "bg-green-100 text-green-800";
      case "COLD": return "bg-blue-100 text-blue-800";
      case "FROZEN": return "bg-cyan-100 text-cyan-800";
      case "COOL": return "bg-indigo-100 text-indigo-800";
      case "WARM": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Storage Locations</h1>
          <p className="text-gray-500">
            Manage your kitchen storage locations and their properties
          </p>
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Location
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Search locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Location Type</Label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectItem value="">All types</SelectItem>
                {LOCATION_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="temperature">Temperature Zone</Label>
              <Select value={selectedTemperature} onValueChange={setSelectedTemperature}>
                <SelectItem value="">All zones</SelectItem>
                {TEMPERATURE_ZONES.map((zone) => (
                  <SelectItem key={zone.value} value={zone.value}>
                    {zone.label}
                  </SelectItem>
                ))}
              </Select>
            </div>
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedType("");
                  setSelectedTemperature("");
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Storage Locations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Storage Locations ({filteredLocations.length})</CardTitle>
          <CardDescription>
            Manage your kitchen storage locations and their properties
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Temperature</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLocations.map((location) => (
                <TableRow key={location.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{location.name}</div>
                      <div className="text-sm text-gray-500 line-clamp-1">
                        {location.description}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getLocationTypeColor(location.location_type)}>
                      {LOCATION_TYPES.find(t => t.value === location.location_type)?.label || location.location_type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getTemperatureColor(location.temperature_zone)}>
                      {TEMPERATURE_ZONES.find(z => z.value === location.temperature_zone)?.label || location.temperature_zone}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-gray-400" />
                      {location.capacity} items
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={location.is_active ? "default" : "secondary"}>
                      {location.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewLocation(location)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditLocation(location)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteLocation(location.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Create Storage Location Dialog */}
      <StorageLocationForm
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSubmit={handleCreateLocation}
      />

      {/* Edit Storage Location Dialog */}
      {selectedLocation && (
        <StorageLocationForm
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          initialData={selectedLocation}
          onSubmit={(data) => handleUpdateLocation(selectedLocation.id, data)}
        />
      )}

      {/* View Storage Location Dialog */}
      {selectedLocation && (
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                {selectedLocation.name}
              </DialogTitle>
              <DialogDescription>
                Storage location details and properties
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 p-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Description</Label>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedLocation.description}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Location Type</Label>
                  <div className="mt-1">
                    <Badge className={getLocationTypeColor(selectedLocation.location_type)}>
                      {LOCATION_TYPES.find(t => t.value === selectedLocation.location_type)?.label || selectedLocation.location_type}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Temperature Zone</Label>
                  <div className="mt-1">
                    <Badge className={getTemperatureColor(selectedLocation.temperature_zone)}>
                      {TEMPERATURE_ZONES.find(z => z.value === selectedLocation.temperature_zone)?.label || selectedLocation.temperature_zone}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Capacity</Label>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedLocation.capacity} items
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <div className="mt-1">
                    <Badge variant={selectedLocation.is_active ? "default" : "secondary"}>
                      {selectedLocation.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Created</Label>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(selectedLocation.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function StorageLocationForm({ open, onOpenChange, initialData, onSubmit }) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    location_type: initialData?.location_type || "PANTRY",
    capacity: initialData?.capacity || 50,
    temperature_zone: initialData?.temperature_zone || "ROOM_TEMPERATURE",
    is_active: initialData?.is_active ?? true,
  });

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const handleReset = () => {
    setFormData({
      name: initialData?.name || "",
      description: initialData?.description || "",
      location_type: initialData?.location_type || "PANTRY",
      capacity: initialData?.capacity || 50,
      temperature_zone: initialData?.temperature_zone || "ROOM_TEMPERATURE",
      is_active: initialData?.is_active ?? true,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Storage Location" : "Create Storage Location"}
          </DialogTitle>
          <DialogDescription>
            {initialData ? "Update the storage location details" : "Add a new storage location to your kitchen"}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 p-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Kitchen Pantry"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location_type">Location Type</Label>
              <Select value={formData.location_type} onValueChange={(value) => setFormData({ ...formData, location_type: value })}>
                {LOCATION_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the storage location and its purpose..."
              rows={3}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="capacity">Capacity (items)</Label>
              <Input
                id="capacity"
                type="number"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
                min="1"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="temperature_zone">Temperature Zone</Label>
              <Select value={formData.temperature_zone} onValueChange={(value) => setFormData({ ...formData, temperature_zone: value })}>
                {TEMPERATURE_ZONES.map((zone) => (
                  <SelectItem key={zone.value} value={zone.value}>
                    {zone.label}
                  </SelectItem>
                ))}
              </Select>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
            />
            <Label htmlFor="is_active">Active</Label>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={handleReset}>
              Reset
            </Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" onClick={handleSubmit}>
              {initialData ? "Update" : "Create"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
} 