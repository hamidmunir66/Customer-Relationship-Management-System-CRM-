export const users = [
  { id: 1, name: "Admin User", role: "Admin" },
  { id: 2, name: "CRM Manager", role: "CRM Manager" },
  { id: 3, name: "Team Member", role: "Team Member" }
]

export const customers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@gmail.com",
    status: "New",
    assignedTo: ["CRM Manager"]
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah@gmail.com",
    status: "In Progress",
    assignedTo: ["Team Member"]
  },
  {
    id: 3,
    name: "Michael Lee",
    email: "michael@gmail.com",
    status: "Closed",
    assignedTo: ["CRM Manager", "Team Member"]
  }
]



export const stats = [
  { name: "Total Customers", value: 8, growth: "+12%" },
  { name: "Active Deals", value: 2, growth: "+8%" },
  { name: "Closed This Month", value: 0, growth: "+15%" },
  { name: "Team Performance", value: "94%", growth: "+3%" },
];

export const chartData = [
  { name: "New", value: 25 },
  { name: "Contacted", value: 25 },
  { name: "In Progress", value: 30 },
  { name: "Closed", value: 20 },
];

export const recentActivity = [
  {
    id: 1,
    user: "John Anderson",
    action: "changed status from contacted to in progress",
    customer: "Thomas Brown",
    time: "2h ago",
  },
  {
    id: 2,
    user: "Sarah Mitchell",
    action: "scheduled follow-up call",
    customer: "Jennifer Williams",
    time: "1d ago",
  },
];

export const teamMembers = [
  { id: 1, name: "John Anderson", role: "Admin" },
  { id: 2, name: "Sarah Mitchell", role: "CRM Manager" },
  { id: 3, name: "Alex Johnson", role: "Team Member" },
];
