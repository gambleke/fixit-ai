
const troubleshootingRules = [
  {
    category: "Wi-Fi / Network",
    keywords: ["wifi", "wi-fi", "internet", "router", "network", "ethernet", "dns", "connection", "connected no internet"],
    solutions: [
      "Restart your router and modem. Unplug them for 30 seconds.",
      "Forget your Wi-Fi network and reconnect.",
      "Restart your computer.",
      "Run Windows Network Troubleshooter.",
      "Open Command Prompt as administrator and run ipconfig /flushdns.",
      "Test your connection using an Ethernet cable.",
      "Update your wireless network adapter driver.",
      "Check whether other devices can connect to the network."
    ]
  },
  {
    category: "Slow Computer / Performance",
    keywords: ["slow computer", "slow pc", "lagging", "freezing", "stuttering", "high cpu", "high memory", "ram", "performance", "unresponsive"],
    solutions: [
      "Open Task Manager and identify applications using excessive CPU or memory.",
      "Disable unnecessary startup applications.",
      "Restart the computer.",
      "Check available storage space.",
      "Install pending Windows updates.",
      "Run a malware scan using Windows Security.",
      "Close unnecessary browser tabs and background applications.",
      "Check whether the computer is overheating."
    ]
  },
  {
    category: "Printer / Peripheral",
    keywords: ["printer", "printing", "print queue", "paper jam", "scanner", "not printing", "offline printer"],
    solutions: [
      "Make sure the printer is powered on.",
      "Check paper, ink, and toner levels.",
      "Clear stuck jobs from the print queue.",
      "Restart the printer and computer.",
      "Set the correct printer as the default.",
      "Update or reinstall the printer driver.",
      "Run the Windows printer troubleshooter.",
      "Check the USB or Wi-Fi connection."
    ]
  },
  {
    category: "Bluetooth / Connectivity",
    keywords: ["bluetooth", "wireless mouse", "wireless keyboard", "headphones", "pairing", "disconnecting"],
    solutions: [
      "Turn Bluetooth off and back on.",
      "Remove the device and pair it again.",
      "Replace or recharge the device batteries.",
      "Restart the computer and Bluetooth device.",
      "Update the Bluetooth driver.",
      "Make sure the device is not connected to another device.",
      "Run the Windows Bluetooth troubleshooter."
    ]
  },
  {
    category: "Display / Monitor",
    keywords: ["monitor", "black screen", "no display", "screen flickering", "resolution", "display", "hdmi", "second monitor"],
    solutions: [
      "Check that the monitor is powered on and the correct input is selected.",
      "Reconnect the HDMI or DisplayPort cable.",
      "Try another display cable or port.",
      "Press Windows + P and select the correct display mode.",
      "Update your graphics driver.",
      "Check Windows resolution and refresh rate settings.",
      "Restart the computer and monitor.",
      "Test the monitor with another device."
    ]
  },
  {
    category: "Audio / Sound",
    keywords: ["sound", "audio", "no sound", "microphone", "speaker", "headset", "volume", "crackling", "static"],
    solutions: [
      "Verify the correct audio output device is selected.",
      "Check volume levels and mute settings.",
      "Reconnect your headphones or speakers.",
      "Restart Windows Audio services.",
      "Update or reinstall the audio driver.",
      "Run the Windows audio troubleshooter.",
      "Check application-specific audio settings.",
      "Test the headset or speakers on another device."
    ]
  },
  {
    category: "Software / Application",
    keywords: ["application", "app", "software", "program", "crashing", "not opening", "not responding", "installation"],
    solutions: [
      "Close the application completely and reopen it.",
      "Restart the computer.",
      "Install the latest application version.",
      "Check compatibility with your Windows version.",
      "Run the application as administrator when appropriate.",
      "Use Windows Settings to repair the application if supported.",
      "Reinstall the application if the issue continues.",
      "Check Event Viewer for application errors."
    ]
  },
  {
    category: "Windows Update / Operating System",
    keywords: ["windows update", "update failed", "blue screen", "bsod", "windows error", "operating system", "boot", "startup repair"],
    solutions: [
      "Restart Windows and retry the update.",
      "Check available disk space.",
      "Run the Windows Update troubleshooter.",
      "Run sfc /scannow as administrator.",
      "Run DISM /Online /Cleanup-Image /RestoreHealth as administrator.",
      "Disconnect unnecessary external devices.",
      "Check Windows Update history for the error code.",
      "Use System Restore if a recent change caused the issue."
    ]
  },
  {
    category: "Security / Malware",
    keywords: ["virus", "malware", "hacked", "ransomware", "pop ups", "popup", "suspicious", "phishing", "security", "antivirus"],
    solutions: [
      "Run a full scan using Windows Security.",
      "Disconnect from the network if you suspect an active compromise.",
      "Remove unfamiliar browser extensions.",
      "Uninstall suspicious applications.",
      "Change affected passwords from a trusted device.",
      "Enable multifactor authentication.",
      "Check Windows startup applications.",
      "Contact your IT or security team if this is a managed device."
    ]
  },
  {
    category: "Hardware / Overheating",
    keywords: ["overheating", "hot laptop", "fan noise", "shutdown", "power off", "battery", "hardware", "hard drive", "ssd"],
    solutions: [
      "Make sure air vents are not blocked.",
      "Clean dust from ventilation openings appropriately.",
      "Check hardware temperatures.",
      "Place the laptop on a hard, flat surface.",
      "Check battery health and power connections.",
      "Run manufacturer hardware diagnostics.",
      "Check drive health and back up important files.",
      "Seek professional inspection if overheating continues."
    ]
  },
  {
    category: "Account / Login",
    keywords: ["password", "login", "sign in", "locked out", "account", "authentication", "credentials", "microsoft account"],
    solutions: [
      "Check Caps Lock and Num Lock.",
      "Verify your username and password.",
      "Use the official password recovery process.",
      "Check whether the account is locked or disabled.",
      "Verify your internet connection.",
      "Check system date and time.",
      "Contact your administrator for work or school accounts."
    ]
  },
  {
    category: "Slow Internet",
    keywords: ["slow internet", "slow wifi", "buffering", "high ping", "latency", "packet loss", "internet speed"],
    solutions: [
      "Run an internet speed test.",
      "Restart your modem and router.",
      "Move closer to the router.",
      "Try the 5 GHz or 6 GHz Wi-Fi band if supported.",
      "Disconnect unused devices.",
      "Test using Ethernet.",
      "Pause downloads and cloud backups.",
      "Contact your internet provider if speeds remain unusually low."
    ]
  },
  {
    category: "Laptop Battery / Charging",
    keywords: ["not charging", "battery draining", "battery life", "charger", "charging port", "plugged in", "battery percentage"],
    solutions: [
      "Check the charger connections.",
      "Try a compatible power adapter.",
      "Inspect the charging port for damage.",
      "Restart the laptop.",
      "Check battery health using manufacturer diagnostics.",
      "Reduce screen brightness and background activity.",
      "Install manufacturer power-management updates.",
      "Stop using a swollen or damaged battery and seek professional service."
    ]
  },
  {
    category: "Browser / Web Problems",
    keywords: ["browser", "chrome", "edge", "website", "web page", "site not loading", "browser crash", "cache"],
    solutions: [
      "Refresh the webpage.",
      "Clear browser cache and cookies.",
      "Temporarily disable browser extensions.",
      "Try private browsing mode.",
      "Update the browser.",
      "Test the website in another browser.",
      "Run ipconfig /flushdns.",
      "Check whether the website is experiencing an outage."
    ]
  },
  {
    category: "Storage / Disk Space",
    keywords: ["disk full", "storage full", "low storage", "not enough space", "hard drive full", "ssd full", "disk space"],
    solutions: [
      "Open Settings > System > Storage.",
      "Run Windows Storage Sense.",
      "Empty the Recycle Bin.",
      "Remove temporary files.",
      "Uninstall applications you no longer use.",
      "Move large personal files to another drive.",
      "Check for unusually large files.",
      "Back up important files before making major changes."
    ]
  },
  {
    category: "Gaming / Graphics",
    keywords: ["game", "gaming", "fps", "low fps", "graphics", "gpu", "stuttering game", "game crash", "directx"],
    solutions: [
      "Update your graphics card driver.",
      "Check whether the game is using the dedicated GPU.",
      "Lower demanding graphics settings.",
      "Close unnecessary background applications.",
      "Verify game files through the game launcher.",
      "Check CPU and GPU temperatures.",
      "Install available game updates.",
      "Check whether your hardware meets the game's requirements."
    ]
  },
  {
    category: "File / Folder Access",
    keywords: ["file missing", "folder missing", "cannot access file", "access denied", "file not found", "corrupted file"],
    solutions: [
      "Check the Recycle Bin.",
      "Search for the file using Windows Search.",
      "Verify the correct storage drive is connected.",
      "Check file and folder permissions.",
      "Review cloud storage recycle bins.",
      "Restore an earlier version if backups are available.",
      "Check drive health if files repeatedly become corrupted."
    ]
  },
  {
    category: "USB / External Devices",
    keywords: ["usb", "flash drive", "external drive", "usb not recognized", "external hard drive", "thumb drive"],
    solutions: [
      "Disconnect and reconnect the USB device.",
      "Try another USB port.",
      "Test the device on another computer.",
      "Restart the computer.",
      "Check Device Manager for device errors.",
      "Update USB controller drivers.",
      "Check Disk Management for the external drive.",
      "Avoid formatting a drive containing files you need to recover."
    ]
  },
  {
    category: "Webcam / Camera",
    keywords: ["webcam", "camera", "camera not working", "video camera", "black camera", "zoom camera"],
    solutions: [
      "Check that the camera is not physically covered.",
      "Verify camera permissions in Windows Privacy settings.",
      "Close other applications using the camera.",
      "Restart the computer.",
      "Update the camera driver.",
      "Select the correct camera in application settings.",
      "Test using the Windows Camera application."
    ]
  },
  {
    category: "Email Problems",
    keywords: ["email", "outlook", "mail", "emails not sending", "emails not receiving", "mailbox full", "smtp", "imap"],
    solutions: [
      "Verify your internet connection.",
      "Check your email provider's service status.",
      "Confirm your account credentials.",
      "Check the Outbox for stuck messages.",
      "Review spam and junk folders.",
      "Check mailbox storage limits.",
      "Update or restart the email application.",
      "Verify incoming and outgoing server settings."
    ]
  },
  {
    category: "Network Printer",
    keywords: ["network printer", "wireless printer", "printer network", "printer disconnected", "printer unavailable"],
    solutions: [
      "Confirm the printer and computer use the same network.",
      "Restart the printer and router.",
      "Print a network configuration page.",
      "Remove and re-add the network printer.",
      "Check whether the printer IP address changed.",
      "Update the printer driver.",
      "Check firewall rules if the printer is unreachable."
    ]
  },
  {
    category: "Windows Startup",
    keywords: ["slow startup", "boot loop", "stuck on startup", "windows won't start", "boot failure", "startup problem"],
    solutions: [
      "Disconnect unnecessary USB devices.",
      "Restart the computer.",
      "Use Windows Recovery Environment and try Startup Repair.",
      "Try Safe Mode to identify problematic drivers.",
      "Check BIOS boot order.",
      "Run hardware diagnostics.",
      "Use System Restore if the problem began after a recent change."
    ]
  },
  {
    category: "Blue Screen Errors",
    keywords: ["blue screen", "bsod", "stop code", "memory management", "critical process died", "system thread exception"],
    solutions: [
      "Record the exact blue screen stop code.",
      "Disconnect recently added hardware.",
      "Update or roll back recently changed drivers.",
      "Run Windows Memory Diagnostic.",
      "Run sfc /scannow as administrator.",
      "Run DISM /Online /Cleanup-Image /RestoreHealth.",
      "Check drive health and crash logs.",
      "Try Safe Mode if Windows cannot start normally."
    ]
  },
  {
    category: "Microsoft Office",
    keywords: ["word", "excel", "powerpoint", "office", "microsoft 365", "office activation", "office crashing"],
    solutions: [
      "Restart the Office application.",
      "Install available Office updates.",
      "Check Microsoft 365 activation.",
      "Open the application in Safe Mode.",
      "Disable problematic add-ins.",
      "Repair Microsoft 365 through Windows Settings.",
      "Restart and sign in again."
    ]
  },
  {
    category: "Teams / Video Conferencing",
    keywords: ["teams", "microsoft teams", "zoom", "video call", "meeting", "screen sharing", "teams microphone"],
    solutions: [
      "Check the selected microphone and speaker.",
      "Verify camera and microphone permissions.",
      "Restart the conferencing application.",
      "Close other applications using the camera or microphone.",
      "Update the application.",
      "Test your network connection.",
      "Clear the application cache if supported."
    ]
  },
  {
    category: "VPN / Remote Access",
    keywords: ["vpn", "remote desktop", "rdp", "remote access", "vpn connection", "tunnel", "cannot connect remotely"],
    solutions: [
      "Confirm your internet works without the VPN.",
      "Disconnect and reconnect to the VPN.",
      "Verify your VPN credentials.",
      "Check whether multifactor authentication is required.",
      "Restart the VPN client.",
      "Check whether the VPN server is operational.",
      "Contact your IT administrator to verify access permissions."
    ]
  },
  {
    category: "DNS / Website Resolution",
    keywords: ["dns error", "dns server", "dns probe", "server ip address could not be found", "name resolution"],
    solutions: [
      "Run ipconfig /flushdns.",
      "Restart your router.",
      "Check DNS server settings.",
      "Try another trusted DNS resolver if permitted.",
      "Run ipconfig /release followed by ipconfig /renew.",
      "Check whether the issue affects multiple websites."
    ]
  },
  {
    category: "PC Power / Shutdown",
    keywords: ["won't turn on", "will not turn on", "computer won't power", "random shutdown", "restarting itself", "power button"],
    solutions: [
      "Check the power cable and wall outlet.",
      "Verify the power supply switch is on, if applicable.",
      "Disconnect external devices and retry.",
      "Check the laptop charger.",
      "Look for overheating or blocked ventilation.",
      "Run manufacturer hardware diagnostics.",
      "Seek professional repair if there are sparks, smoke, or electrical smells."
    ]
  },
  {
    category: "Keyboard / Mouse",
    keywords: ["keyboard not working", "mouse not working", "keys not working", "mouse lag", "keyboard lag", "touchpad"],
    solutions: [
      "Reconnect the keyboard or mouse.",
      "Replace or recharge wireless batteries.",
      "Try another USB port.",
      "Restart the computer.",
      "Check keyboard language and accessibility settings.",
      "Update the device driver.",
      "Test the device on another computer."
    ]
  },
  {
    category: "System Date / Time",
    keywords: ["wrong time", "incorrect date", "clock wrong", "time not syncing", "certificate error", "date and time"],
    solutions: [
      "Open Settings > Time & Language > Date & Time.",
      "Enable automatic time synchronization.",
      "Select the correct time zone.",
      "Select Sync now.",
      "Restart the Windows Time service if necessary.",
      "Check BIOS clock settings if the time resets after shutdown."
    ]
  },
  {
    category: "Application Permissions",
    keywords: ["permission denied", "administrator permission", "access denied", "app permission", "blocked application"],
    solutions: [
      "Check application permissions in Windows Settings.",
      "Run the application as administrator when appropriate.",
      "Verify your Windows account privileges.",
      "Check folder security permissions.",
      "Review Windows Security protection history.",
      "Contact your administrator if organizational policies block the action."
    ]
  },
  {
    category: "Cloud Storage / OneDrive",
    keywords: ["onedrive", "cloud sync", "syncing", "cloud storage", "files not syncing", "dropbox", "google drive"],
    solutions: [
      "Check your internet connection.",
      "Confirm you are signed in to the correct account.",
      "Check available cloud storage.",
      "Pause and resume synchronization.",
      "Restart the cloud storage application.",
      "Check file-name and path restrictions.",
      "Update the synchronization application."
    ]
  },
  {
    category: "System File Corruption",
    keywords: ["corrupted windows", "system files", "file corruption", "dll error", "missing dll", "system error"],
    solutions: [
      "Open Command Prompt as administrator.",
      "Run sfc /scannow.",
      "Run DISM /Online /Cleanup-Image /RestoreHealth.",
      "Restart Windows after repairs finish.",
      "Install pending Windows updates.",
      "Check drive health if corruption returns."
    ]
  },
  {
    category: "Network Adapter",
    keywords: ["network adapter", "ethernet adapter", "wifi adapter", "adapter not working", "network card"],
    solutions: [
      "Disable and re-enable the adapter in Network Connections.",
      "Restart the computer.",
      "Update or reinstall the network adapter driver.",
      "Check Device Manager for warning icons.",
      "Run netsh winsock reset as administrator.",
      "Use Windows Network Reset as a last troubleshooting step."
    ]
  },
  {
    category: "Firewall / Connection Blocking",
    keywords: ["firewall", "connection blocked", "blocked connection", "port blocked", "cannot access server"],
    solutions: [
      "Check Windows Firewall notifications and logs.",
      "Verify the application is allowed through the firewall.",
      "Check whether your organization manages firewall policies.",
      "Confirm the required service and port are available.",
      "Do not permanently disable your firewall to troubleshoot."
    ]
  },
  {
    category: "Application Updates",
    keywords: ["update app", "application update", "update stuck", "update error", "failed to update"],
    solutions: [
      "Restart the application and retry the update.",
      "Check available storage.",
      "Verify your internet connection.",
      "Run the updater as administrator if appropriate.",
      "Restart Windows.",
      "Download updates only from the official publisher."
    ]
  },
  {
    category: "Gaming Controller",
    keywords: ["controller", "gamepad", "ps5 controller", "dualsense", "xbox controller", "controller not connecting"],
    solutions: [
      "Reconnect the controller using a compatible USB cable.",
      "Charge the controller.",
      "Remove and re-pair it over Bluetooth.",
      "Check the game's input settings.",
      "Update controller firmware using the official manufacturer utility.",
      "Test the controller with another device."
    ]
  },
  {
    category: "Virtualization",
    keywords: ["virtual machine", "vm", "virtualbox", "vmware", "hyper-v", "virtualization"],
    solutions: [
      "Confirm hardware virtualization is enabled in BIOS or UEFI.",
      "Check available RAM and disk space.",
      "Restart the virtualization application.",
      "Verify the virtual machine network adapter.",
      "Check for conflicts between virtualization platforms.",
      "Install supported virtualization software updates."
    ]
  },
  {
    category: "Developer Tools / FixIt AI",
    keywords: ["npm", "node", "node.js", "next.js", "next not recognized", "package.json", "localhost", "npm install", "vscode", "visual studio code", "react", "javascript", "terminal"],
    solutions: [
      "Verify Node.js is installed by running node -v.",
      "Verify npm is installed by running npm -v.",
      "Run npm install from the directory containing package.json.",
      "Confirm the terminal is open in the correct project directory.",
      "If 'next is not recognized' appears, run npm install and retry npm run dev.",
      "Check that required dependencies are listed in package.json.",
      "If port 3000 is busy, check whether another development server is running.",
      "Restart VS Code after changing environment variables."
    ]
  },
  {
    category: "General IT Support",
    keywords: [],
    solutions: [
      "Restart the affected device.",
      "Check all power and connection cables.",
      "Install available operating system updates.",
      "Record any error messages or error codes.",
      "Review recent software or hardware changes.",
      "Test the issue using another device or account.",
      "Document the steps that reproduce the problem.",
      "Contact IT support if the issue continues."
    ]
  }
];

function calculateSeverity(description) {
  const text = description.toLowerCase();

  const highRisk = [
    "ransomware",
    "hacked",
    "data breach",
    "data loss",
    "overheating",
    "smoke",
    "burning smell",
    "sparks",
    "swollen battery",
    "stolen password",
    "compromised account",
    "unauthorized access"
  ];

  const mediumRisk = [
    "crashing",
    "freezing",
    "not working",
    "cannot access",
    "can't access",
    "error",
    "disconnecting",
    "blue screen",
    "slow",
    "failed"
  ];

  if (highRisk.some(word => text.includes(word))) return "High";
  if (mediumRisk.some(word => text.includes(word))) return "Medium";

  return "Low";
}

function diagnoseIssue(description) {
  const text = description.toLowerCase();

  let bestMatch = null;
  let highestScore = 0;

  for (const rule of troubleshootingRules) {
    let score = 0;

    for (const keyword of rule.keywords) {
      if (text.includes(keyword.toLowerCase())) {
        score += keyword.includes(" ") ? 3 : 1;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = rule;
    }
  }

  if (!bestMatch) {
    bestMatch = troubleshootingRules.find(
      rule => rule.category === "General IT Support"
    );
  }

  return {
    category: bestMatch.category,
    severity: calculateSeverity(description),
    confidence: highestScore > 0
      ? Math.min(99, 65 + highestScore * 5)
      : 35,
    solutions: bestMatch.solutions
  };
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Accept several possible frontend field names.
    const possibleDescriptions = [
      body?.description,
      body?.problem,
      body?.issue,
      body?.input,
      body?.prompt,
      body?.message,
      body?.text,
      body?.userInput,
      body?.user_input,
      body?.issueDescription,
      body?.problemDescription,
      body?.symptoms,
      body?.query
    ];

    const description = possibleDescriptions.find(
      value => typeof value === "string" && value.trim().length > 0
    )?.trim();

    if (!description) {
      return Response.json(
        {
          success: false,
          error: "Please enter a description of your IT problem."
        },
        { status: 400 }
      );
    }

    const diagnosis = diagnoseIssue(description);

    const explanation =
      `Your issue has been classified as ${diagnosis.category}. ` +
      `The estimated severity is ${diagnosis.severity}. ` +
      `Here are recommended troubleshooting steps based on your description.`;

    const toolsUsed = [
      {
        tool: "classify_issue",
        input: description,
        result: {
          category: diagnosis.category,
          severity: diagnosis.severity,
          confidence: diagnosis.confidence
        }
      },
      {
        tool: "troubleshooting_guide",
        input: diagnosis.category,
        result: diagnosis.solutions
      }
    ];

    return Response.json({
      success: true,
      classification: {
        category: diagnosis.category,
        severity: diagnosis.severity,
        confidence: diagnosis.confidence
      },
      category: diagnosis.category,
      severity: diagnosis.severity,
      confidence: diagnosis.confidence,
      explanation,
      solutions: diagnosis.solutions,
      toolsUsed
    });

  } catch (error) {
    console.error("FixIt AI diagnosis error:", error);

    return Response.json(
      {
        success: false,
        error: "The diagnosis engine encountered an unexpected error."
      },
      { status: 500 }
    );
  }
}
