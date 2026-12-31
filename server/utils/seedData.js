import User from '../models/User.js';
import Issue from '../models/Issue.js';
import Vote from '../models/Vote.js';

export const INDIAN_DEMO_USERS = [
  // Super Admins
  {
    name: 'Rajesh Kulkarni',
    email: 'superadmin@civicconnect.org',
    password: 'Password123!',
    role: 'super_admin',
    department: '',
    phone: '+91 98201 10001'
  },
  {
    name: 'Ananya Deshmukh',
    email: 'ananya.admin@civicconnect.org',
    password: 'Password123!',
    role: 'super_admin',
    department: '',
    phone: '+91 98201 10002'
  },

  // Department Admins (All 8 Civic Sectors)
  {
    name: 'Arjun Mehta',
    email: 'roads.admin@civicconnect.org',
    password: 'Password123!',
    role: 'department_admin',
    department: 'Roads and Infrastructure',
    phone: '+91 98201 20001'
  },
  {
    name: 'Kavita Nair',
    email: 'water.admin@civicconnect.org',
    password: 'Password123!',
    role: 'department_admin',
    department: 'Water Supply',
    phone: '+91 98201 20002'
  },
  {
    name: 'Vikram Reddy',
    email: 'electricity.admin@civicconnect.org',
    password: 'Password123!',
    role: 'department_admin',
    department: 'Electricity',
    phone: '+91 98201 20003'
  },
  {
    name: 'Sunita Verma',
    email: 'sanitation.admin@civicconnect.org',
    password: 'Password123!',
    role: 'department_admin',
    department: 'Sanitation and Waste Management',
    phone: '+91 98201 20004'
  },
  {
    name: 'Suresh Iyer',
    email: 'safety.admin@civicconnect.org',
    password: 'Password123!',
    role: 'department_admin',
    department: 'Public Safety',
    phone: '+91 98201 20005'
  },
  {
    name: 'Meera Joshi',
    email: 'lighting.admin@civicconnect.org',
    password: 'Password123!',
    role: 'department_admin',
    department: 'Street Lighting',
    phone: '+91 98201 20006'
  },
  {
    name: 'Rohan Joshi',
    email: 'drainage.admin@civicconnect.org',
    password: 'Password123!',
    role: 'department_admin',
    department: 'Drainage',
    phone: '+91 98201 20007'
  },
  {
    name: 'Deepak Rao',
    email: 'other.admin@civicconnect.org',
    password: 'Password123!',
    role: 'department_admin',
    department: 'Other',
    phone: '+91 98201 20008'
  },

  // Citizens
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@gmail.com',
    password: 'Password123!',
    role: 'citizen',
    department: '',
    phone: '+91 98450 30001'
  },
  {
    name: 'Karthik Subramanian',
    email: 'karthik.s@gmail.com',
    password: 'Password123!',
    role: 'citizen',
    department: '',
    phone: '+91 98450 30002'
  },
  {
    name: 'Sneha Patel',
    email: 'sneha.patel@gmail.com',
    password: 'Password123!',
    role: 'citizen',
    department: '',
    phone: '+91 98450 30003'
  },
  {
    name: 'Rahul Gupta',
    email: 'rahul.gupta@gmail.com',
    password: 'Password123!',
    role: 'citizen',
    department: '',
    phone: '+91 98450 30004'
  },
  {
    name: 'Aarti Menon',
    email: 'aarti.menon@gmail.com',
    password: 'Password123!',
    role: 'citizen',
    department: '',
    phone: '+91 98450 30005'
  }
];

export const buildSampleIssues = (createdUsers) => {
  const byEmail = (email) => createdUsers.find((u) => u.email === email);
  const byDept = (dept) => createdUsers.find((u) => u.department === dept);

  const superAdmin = byEmail('superadmin@civicconnect.org');
  const roadsAdmin = byDept('Roads and Infrastructure');
  const waterAdmin = byDept('Water Supply');
  const electricityAdmin = byDept('Electricity');
  const sanitationAdmin = byDept('Sanitation and Waste Management');
  const safetyAdmin = byDept('Public Safety');
  const lightingAdmin = byDept('Street Lighting');
  const drainageAdmin = byDept('Drainage');
  const otherAdmin = byDept('Other');

  const priya = byEmail('priya.sharma@gmail.com');
  const karthik = byEmail('karthik.s@gmail.com');
  const sneha = byEmail('sneha.patel@gmail.com');
  const rahul = byEmail('rahul.gupta@gmail.com');
  const aarti = byEmail('aarti.menon@gmail.com');

  const day = 86400000;
  const hour = 3600000;
  const now = Date.now();

  // GeoJSON coordinates: [longitude, latitude] centered around Bengaluru, India
  return [
    {
      title: 'Deep Pothole Crater on MG Road Near Metro Pillar 42',
      description: 'Large crater approximately 1 foot deep in the middle traffic lane near Trinity Metro Station. Several two-wheelers have skidded during evening peak traffic.',
      imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80',
      category: 'Pothole',
      department: 'Roads and Infrastructure',
      severity: 'High',
      status: 'In Progress',
      location: { type: 'Point', coordinates: [77.6197, 12.9756] },
      address: 'MG Road, Near Metro Pillar 42, Bengaluru',
      reportedBy: karthik._id,
      assignedTo: roadsAdmin._id,
      votes: 24,
      supporters: [karthik._id, priya._id, sneha._id, rahul._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: karthik._id,
          updatedByName: karthik.name,
          note: 'Submitted with clear road photograph.',
          timestamp: new Date(now - 6 * day)
        },
        {
          status: 'Verified',
          updatedBy: roadsAdmin._id,
          updatedByName: roadsAdmin.name,
          note: 'Ward engineer inspected crater depth and marked hazard cones.',
          timestamp: new Date(now - 4 * day)
        },
        {
          status: 'In Progress',
          updatedBy: roadsAdmin._id,
          updatedByName: roadsAdmin.name,
          note: 'Cold-mix asphalt repair crew scheduled for overnight patching.',
          timestamp: new Date(now - 1 * day)
        }
      ],
      aiAnalysis: {
        confidence: 0.96,
        suggestedTitle: 'Deep Pothole on Main Road',
        suggestedDepartment: 'Roads and Infrastructure',
        suggestedSeverity: 'High',
        summary: 'Severe asphalt depression posing high accident risk for commuters.',
        detectedTags: ['pothole', 'traffic_risk', 'asphalt']
      }
    },
    {
      title: 'Major Drinking Water Pipe Burst in Indiranagar 100ft Road',
      description: 'Clean Cauvery water is gushing continuously onto the footpath from a ruptured underground main pipeline near 12th Main junction. Nearby homes have low water pressure.',
      imageUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&auto=format&fit=crop&q=80',
      category: 'Water Leak',
      department: 'Water Supply',
      severity: 'Critical',
      status: 'Verified',
      location: { type: 'Point', coordinates: [77.6412, 12.9716] },
      address: '100 Feet Road, 12th Main, Indiranagar, Bengaluru',
      reportedBy: priya._id,
      assignedTo: waterAdmin._id,
      votes: 36,
      supporters: [priya._id, karthik._id, aarti._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: priya._id,
          updatedByName: priya.name,
          note: 'Urgent report: continuous clean water wastage flooding pavement.',
          timestamp: new Date(now - 2 * day)
        },
        {
          status: 'Verified',
          updatedBy: waterAdmin._id,
          updatedByName: waterAdmin.name,
          note: 'Emergency valve isolation crew dispatched to site.',
          timestamp: new Date(now - 10 * hour)
        }
      ],
      aiAnalysis: {
        confidence: 0.95,
        suggestedTitle: 'Main Water Pipeline Rupture',
        suggestedDepartment: 'Water Supply',
        suggestedSeverity: 'Critical',
        summary: 'High-volume water leak damaging road base and interrupting supply.',
        detectedTags: ['water_leak', 'pipe_burst', 'flooding']
      }
    },
    {
      title: 'Sparking Overhead Power Cable Near Koramangala Bus Stand',
      description: 'A live overhead electric wire snapped after heavy wind and is hanging dangerously low near the footpath close to Sony World signal bus shelter.',
      imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&auto=format&fit=crop&q=80',
      category: 'Electrical Hazard',
      department: 'Electricity',
      severity: 'Critical',
      status: 'Reported',
      location: { type: 'Point', coordinates: [77.6245, 12.9352] },
      address: '80 Feet Road, Sony World Signal, Koramangala, Bengaluru',
      reportedBy: rahul._id,
      assignedTo: electricityAdmin._id,
      votes: 42,
      supporters: [rahul._id, priya._id, karthik._id, sneha._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: rahul._id,
          updatedByName: rahul.name,
          note: 'Pedestrians warned to avoid footpath near the sparking wire.',
          timestamp: new Date(now - 5 * hour)
        }
      ],
      aiAnalysis: {
        confidence: 0.98,
        suggestedTitle: 'Exposed Live Electrical Cable',
        suggestedDepartment: 'Electricity',
        suggestedSeverity: 'Critical',
        summary: 'Immediate electrocution and fire hazard requiring urgent shutdown.',
        detectedTags: ['live_wire', 'electrocution_hazard', 'urgent']
      }
    },
    {
      title: 'Overflowing Garbage Bins in Jayanagar 4th Block Market Lane',
      description: 'Uncollected organic and plastic waste spilling out onto the pedestrian lane behind the vegetable market, causing foul smell and stray dog menace.',
      imageUrl: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&auto=format&fit=crop&q=80',
      category: 'Waste Overflow',
      department: 'Sanitation and Waste Management',
      severity: 'Medium',
      status: 'Resolved',
      location: { type: 'Point', coordinates: [77.5838, 12.9299] },
      address: 'Jayanagar 4th Block Shopping Complex, Bengaluru',
      reportedBy: sneha._id,
      assignedTo: sanitationAdmin._id,
      votes: 17,
      supporters: [sneha._id, aarti._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: sneha._id,
          updatedByName: sneha.name,
          note: 'Reported overflow blocking morning shoppers.',
          timestamp: new Date(now - 14 * day)
        },
        {
          status: 'Verified',
          updatedBy: sanitationAdmin._id,
          updatedByName: sanitationAdmin.name,
          note: 'Health inspector confirmed missed pickup schedule.',
          timestamp: new Date(now - 12 * day)
        },
        {
          status: 'In Progress',
          updatedBy: sanitationAdmin._id,
          updatedByName: sanitationAdmin.name,
          note: 'Compactor truck deployed for bulk clearance.',
          timestamp: new Date(now - 11 * day)
        },
        {
          status: 'Resolved',
          updatedBy: sanitationAdmin._id,
          updatedByName: sanitationAdmin.name,
          note: 'Area completely cleared, disinfected, and fresh bins placed.',
          timestamp: new Date(now - 9 * day)
        }
      ],
      resolutionNotes: 'Market lane cleared and sanitized by Ward 168 waste management team.',
      resolutionImageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&auto=format&fit=crop&q=80',
      aiAnalysis: {
        confidence: 0.92,
        suggestedTitle: 'Overflowing Municipal Garbage',
        suggestedDepartment: 'Sanitation and Waste Management',
        suggestedSeverity: 'Medium',
        summary: 'Accumulated solid waste blocking public market walkway.',
        detectedTags: ['garbage', 'sanitation', 'waste']
      }
    },
    {
      title: 'Streetlight Cluster Out Along Cubbon Park Jogging Track',
      description: 'Five consecutive LED poles along the eastern perimeter walkway have stopped working, making the path completely dark after 6:30 PM.',
      imageUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800&auto=format&fit=crop&q=80',
      category: 'Streetlight Out',
      department: 'Street Lighting',
      severity: 'Medium',
      status: 'In Progress',
      location: { type: 'Point', coordinates: [77.5929, 12.9763] },
      address: 'Kasturba Road Entrance, Cubbon Park, Bengaluru',
      reportedBy: aarti._id,
      assignedTo: lightingAdmin._id,
      votes: 21,
      supporters: [aarti._id, priya._id, karthik._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: aarti._id,
          updatedByName: aarti.name,
          note: 'Evening walkers reported poor visibility.',
          timestamp: new Date(now - 5 * day)
        },
        {
          status: 'Verified',
          updatedBy: lightingAdmin._id,
          updatedByName: lightingAdmin.name,
          note: 'Faulty feeder box timer identified.',
          timestamp: new Date(now - 3 * day)
        },
        {
          status: 'In Progress',
          updatedBy: lightingAdmin._id,
          updatedByName: lightingAdmin.name,
          note: 'Electrical technician replacing LED drivers and relay switch.',
          timestamp: new Date(now - 1 * day)
        }
      ]
    },
    {
      title: 'Missing Stormwater Drain Cover on Outer Ring Road',
      description: 'Heavy iron grate is missing from the roadside stormwater drain near Bellandur signal, leaving a deep open cavity directly in the two-wheeler lane.',
      imageUrl: 'https://images.unsplash.com/photo-1519817914152-22d216bb9170?w=800&auto=format&fit=crop&q=80',
      category: 'Drainage Issue',
      department: 'Drainage',
      severity: 'Critical',
      status: 'Verified',
      location: { type: 'Point', coordinates: [77.6746, 12.9279] },
      address: 'Outer Ring Road, Near Bellandur Signal, Bengaluru',
      reportedBy: karthik._id,
      assignedTo: drainageAdmin._id,
      votes: 33,
      supporters: [karthik._id, rahul._id, sneha._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: karthik._id,
          updatedByName: karthik.name,
          note: 'Open manhole poses severe hazard during rain.',
          timestamp: new Date(now - 2 * day)
        },
        {
          status: 'Verified',
          updatedBy: drainageAdmin._id,
          updatedByName: drainageAdmin.name,
          note: 'Temporary barricades placed; replacement RCC slab ordered.',
          timestamp: new Date(now - 12 * hour)
        }
      ]
    },
    {
      title: 'Damaged Crash Barrier on Hebbal Flyover Service Ramp',
      description: 'A tempo collision bent nearly 20 feet of steel guardrail on the outer curve of the service ramp descending toward the main road.',
      imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80',
      category: 'Guardrail Damage',
      department: 'Public Safety',
      severity: 'High',
      status: 'In Progress',
      location: { type: 'Point', coordinates: [77.5913, 13.0358] },
      address: 'Hebbal Flyover Service Road, North Bengaluru',
      reportedBy: rahul._id,
      assignedTo: safetyAdmin._id,
      votes: 15,
      supporters: [rahul._id, priya._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: rahul._id,
          updatedByName: rahul.name,
          note: 'Guardrail detached from concrete anchor bolts.',
          timestamp: new Date(now - 7 * day)
        },
        {
          status: 'Verified',
          updatedBy: safetyAdmin._id,
          updatedByName: safetyAdmin.name,
          note: 'Safety inspection flagged sharp protruding metal edge.',
          timestamp: new Date(now - 5 * day)
        },
        {
          status: 'In Progress',
          updatedBy: safetyAdmin._id,
          updatedByName: safetyAdmin.name,
          note: 'Welding and replacement railing team mobilized.',
          timestamp: new Date(now - 2 * day)
        }
      ]
    },
    {
      title: 'Broken Footpath Slabs Near Malleshwaram 8th Cross',
      description: 'Tree roots pushed up multiple cement footpath slabs outside the school gate, making it unsafe for senior citizens and students walking to class.',
      imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&auto=format&fit=crop&q=80',
      category: 'Sidewalk Defect',
      department: 'Roads and Infrastructure',
      severity: 'Medium',
      status: 'Reported',
      location: { type: 'Point', coordinates: [77.5712, 13.0031] },
      address: '8th Cross, Sampige Road, Malleshwaram, Bengaluru',
      reportedBy: priya._id,
      assignedTo: roadsAdmin._id,
      votes: 9,
      supporters: [priya._id, aarti._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: priya._id,
          updatedByName: priya.name,
          note: 'Schoolchildren tripping over uneven stone slabs.',
          timestamp: new Date(now - 3 * day)
        }
      ]
    },
    {
      title: 'Waterlogging and Blocked Drain in HSR Layout Sector 2',
      description: 'Stagnant rainwater has accumulated across half the street for two days due to plastic debris clogging the roadside drain inlet.',
      imageUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&auto=format&fit=crop&q=80',
      category: 'Drainage Blockage',
      department: 'Drainage',
      severity: 'High',
      status: 'Reported',
      location: { type: 'Point', coordinates: [77.6476, 12.9116] },
      address: '27th Main, HSR Layout Sector 2, Bengaluru',
      reportedBy: sneha._id,
      assignedTo: drainageAdmin._id,
      votes: 19,
      supporters: [sneha._id, rahul._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: sneha._id,
          updatedByName: sneha.name,
          note: 'Breeding mosquitoes and slowing traffic near apartment gate.',
          timestamp: new Date(now - 1 * day)
        }
      ]
    },
    {
      title: 'Fallen Tree Branch Blocking Whitefield Main Road Lane',
      description: 'A large dried branch fell onto the left lane after heavy rain, forcing buses and cars to swerve suddenly.',
      imageUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&auto=format&fit=crop&q=80',
      category: 'Road Obstruction',
      department: 'Other',
      severity: 'Low',
      status: 'Resolved',
      location: { type: 'Point', coordinates: [77.7499, 12.9698] },
      address: 'ITPL Main Road, Whitefield, Bengaluru',
      reportedBy: aarti._id,
      assignedTo: otherAdmin._id,
      votes: 12,
      supporters: [aarti._id, karthik._id],
      statusHistory: [
        {
          status: 'Reported',
          updatedBy: aarti._id,
          updatedByName: aarti.name,
          note: 'Branch blocking left turning lane.',
          timestamp: new Date(now - 20 * day)
        },
        {
          status: 'Verified',
          updatedBy: superAdmin._id,
          updatedByName: superAdmin.name,
          note: 'Forest cell team notified.',
          timestamp: new Date(now - 19 * day)
        },
        {
          status: 'Resolved',
          updatedBy: otherAdmin._id,
          updatedByName: otherAdmin.name,
          note: 'Branch cut and cleared from roadway.',
          timestamp: new Date(now - 18 * day)
        }
      ],
      resolutionNotes: 'Fallen branch trimmed, cleared, and transported for composting.'
    }
  ];
};

export const seedInitialData = async ({ forceReset = false, includeSampleIssues = process.env.SEED_SAMPLE_ISSUES === 'true' } = {}) => {
  try {
    if (forceReset) {
      console.log('Clearing all existing data (votes, issues, users)...');
      await Promise.all([
        Vote.deleteMany({}),
        Issue.deleteMany({}),
        User.deleteMany({})
      ]);
      console.log('Previous database records deleted.');
    } else {
      const existingCount = await User.countDocuments();
      if (existingCount > 0) {
        console.log('CivicConnect demo users already seeded.');
        return;
      }
    }

    console.log('Seeding CivicConnect database with Indian demo users...');
    const createdUsers = [];
    for (const u of INDIAN_DEMO_USERS) {
      let existing = await User.findOne({ email: u.email });
      if (!existing) {
        existing = await User.create(u);
      }
      createdUsers.push(existing);
    }

    console.log(`Seeded ${createdUsers.length} Indian user & admin accounts.`);

    if (!includeSampleIssues) {
      console.log('Skipping sample issues creation.');
      return { usersCount: createdUsers.length, issuesCount: 0, votesCount: 0 };
    }

    const sampleIssues = buildSampleIssues(createdUsers);
    const createdIssues = await Issue.create(sampleIssues);

    const votesToCreate = [];
    createdIssues.forEach((issue) => {
      (issue.supporters || []).forEach((userId) => {
        votesToCreate.push({
          user: userId,
          issue: issue._id,
          createdAt: new Date()
        });
      });
    });

    if (votesToCreate.length > 0) {
      await Vote.create(votesToCreate);
    }

    console.log(`Seeding complete: ${createdUsers.length} users, ${createdIssues.length} issues, ${votesToCreate.length} votes.`);
    return {
      usersCount: createdUsers.length,
      issuesCount: createdIssues.length,
      votesCount: votesToCreate.length
    };
  } catch (err) {
    console.error('Error during data seeding:', err);
    throw err;
  }
};
