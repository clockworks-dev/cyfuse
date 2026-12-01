/* =========================================================
   Cybersecurity — interactions and data
   ========================================================= */

/* ---------- Data: module hours ---------- */
const MODULES = [
  {
    num: '01',
    name: 'Cyber Security Awareness',
    hrs: 3,
    chips: ['phishing', 'passwords and 2FA', 'privacy', 'legal framework'],
    outcomes: [
      'explain the <strong>CIA triad</strong> (confidentiality, integrity, availability)',
      'distinguish between types of <strong>threats, attackers and attacks</strong>',
      'recognize <strong>phishing</strong> and social engineering',
      'apply good <strong>digital hygiene</strong> practices (passwords, two-factor authentication, password managers) and explain the basics of the legal framework (GDPR, unauthorized access as a criminal offense)'
    ],
    content: [
      'Why security matters: real incidents and their consequences (<strong>WannaCry</strong>, data breaches)',
      'The <strong>CIA triad</strong>; threat, vulnerability, risk — how an attacker thinks',
      'Types of attackers and motivations: <strong>phishing, malware, ransomware, DDoS</strong>',
      'Social engineering and the psychology of deception (urgency, authority, fear)',
      'Passwords and password managers, <strong>two-factor authentication</strong> (2FA/MFA)',
      'Privacy, digital footprint and security on social media',
      'Legal framework: <strong>GDPR</strong>, reporting an incident to the National CERT, unauthorized access as a criminal offense'
    ],
    sources: [
      ['CARNET National CERT (cert.hr) — #SurfajSigurnije', 'https://www.cert.hr/'],
      ['Have I Been Pwned — password breach check', 'https://haveibeenpwned.com/'],
      ['NIST SP 800-63B — Digital Identity Guidelines', 'https://pages.nist.gov/800-63-4/sp800-63b.html'],
      ['Criminal Code of the Republic of Croatia, Art. 266 — Unauthorized Access', 'https://www.zakon.hr/z/98/kazneni-zakon'],
      ['CERT.hr — Safe Booklet (Sigurna knjižica)', 'https://www.cert.hr/sigurna-knjizica/'],
      ['CARNET — Fundamentals of Cyber Protection (handbook, 2025)', 'https://edutorij.carnet.hr/']
    ],
    tasks: [
      {
        badge: 'Task 1',
        title: 'Phishing email analysis — "Spot the scam"',
        steps: [
          'The teacher prepares <strong>6 sample messages</strong> (email, SMS, social media message): 4 fake (phishing, fake prize, fake urgent IT support notice, fake online shop) and 2 real, legitimate ones.',
          'Students work in pairs and review the messages, filling in a table for each: sender address, displayed link text versus the actual URL, tone of the message, grammar mistakes, attachments.',
          'For each message they decide: legitimate or scam? They justify their decision with at least three indicators.',
          'Lesson: attackers exploit emotions (urgency, fear, greed) and false identities; always check the real sender address and URL.'
        ],
        outcome: 'A completed analysis table for all 6 messages with justifications and correctly classified examples; the student independently lists at least 5 typical features of a phishing message.'
      },
      {
        badge: 'Task 2',
        title: 'My password at risk — data breach check',
        steps: [
          'The student checks one of their own (or a school demonstration) email addresses on <strong>Have I Been Pwned</strong> and records in which data breaches the address was compromised.',
          'They assess the risk: was a password leaked along with the address, and is that password still used anywhere?',
          'They set a unique password (at least 8 characters with 2FA, or at least 15 characters without 2FA, according to NIST recommendations) and enable 2FA on one of their own accounts.',
          'Discussion: why you should not use the same password across multiple services and how a password manager solves that problem.'
        ],
        outcome: 'A report on the breach check status, one newly set unique password and 2FA activated on a specific account; the student explains why password length increases security.'
      }
    ]
  },
  {
    num: '02',
    name: 'Ethical Hacking',
    hrs: 4,
    chips: ['white/grey/black hat', 'pentest phases', 'Nmap', 'MITRE ATT&CK'],
    outcomes: [
      'distinguish between <strong>white/grey/black hat</strong> approaches',
      'describe the <strong>phases of penetration testing</strong>',
      'state the legal and ethical rules (written authorization, rules of engagement)',
      'independently perform a simple <strong>scan in the lab</strong>',
      'explain <strong>responsible disclosure</strong> and bug bounty programs'
    ],
    content: [
      'What ethical hacking is, the differences between white/grey/black hat, <strong>rules of engagement</strong> and written authorization',
      'Phases of penetration testing: reconnaissance, scanning, gaining access, maintaining access, reporting',
      'The <strong>Cyber Kill Chain</strong> and an overview of the <strong>MITRE ATT&CK</strong> matrix — how attacker behavior is described',
      'Lab setup: virtual machines (<strong>Kali Linux</strong> and vulnerable targets), command-line basics',
      'The first tool: <strong>Nmap</strong> (scanning open ports and service versions), permitted target scanme.nmap.org',
      'Responsible disclosure and bug bounty; the National CERT\'s <strong>Hacknite</strong> and <strong>Hackultet</strong> competitions'
    ],
    sources: [
      ['TryHackMe — Pre Security path', 'https://tryhackme.com/path/outline/beginner'],
      ['MITRE ATT&CK — knowledge base of attacker tactics', 'https://attack.mitre.org/'],
      ['Nmap — documentation (scanme.nmap.org)', 'https://nmap.org/book/man-examples.html'],
      ['Hacknite — the National CERT\'s CTF competition', 'https://www.cert.hr/hacknite'],
      ['Hackultet — platform for practicing CTF tasks', 'https://platforma.hackultet.hr/'],
      ['CARNET — Fundamentals of Cyber Protection (handbook, 2025)', 'https://edutorij.carnet.hr/']
    ],
    tasks: [
      {
        badge: 'Task 3',
        title: 'Set up the lab and scan a vulnerable target',
        steps: [
          'The student installs <strong>VirtualBox</strong> and starts the prepared <strong>Kali Linux and Metasploitable2</strong> virtual machines (or uses TryHackMe rooms if the school lacks enough resources).',
          'From Kali Linux they run a basic scan of the virtual target: <code>nmap -sV [target IP address]</code> and note which services (port, version) are visible.',
          'They repeat the scan on the permitted public target <code>scanme.nmap.org</code> and compare the results — which port is open and why.',
          'They write a mini report: a list of discovered services, an assessment of the attack vector and a simple defense recommendation (e.g. disable unnecessary services).'
        ],
        outcome: 'Two successful scans (local lab and scanme.nmap.org) and a mini report with findings; the student distinguishes legitimate practice scanning from unauthorized scanning of other people\'s systems.'
      },
      {
        badge: 'Task 4',
        title: 'The attacker\'s path — MITRE ATT&CK map',
        steps: [
          'In pairs, choose one real technique from the MITRE ATT&CK knowledge base (e.g. <strong>T1566 Phishing</strong> or <strong>T1110 Brute Force</strong>) and study its description, tactic and related vulnerabilities.',
          'On an A4 sheet draw an "attack map": tactics (why) → technique (how) → real-world example → possible defense (detection, mitigation).',
          'Present the map to the class in 3 minutes; the class adds any missed defensive measures.',
          'Link to practice: the national CTFs Hacknite and Hackultet use similar scenarios — sign up for the next competition.'
        ],
        outcome: 'One presented ATT&CK map with a clearly marked attack path and countermeasures; the student explains the difference between a tactic and a technique.'
      }
    ]
  },
  {
    num: '03',
    name: 'Network Security',
    hrs: 5,
    chips: ['Wireshark', 'OSI/TCP-IP', 'ARP spoofing', 'firewall', 'WPA3'],
    outcomes: [
      'explain how networks work from a security standpoint (<strong>OSI/TCP-IP, IP, ports, DNS, DHCP, HTTP/HTTPS</strong>)',
      'analyze network traffic with <strong>Wireshark</strong>',
      'recognize common network attacks (<strong>sniffing, ARP spoofing, DoS/DDoS, man-in-the-middle</strong>)',
      'configure basic protections (<strong>firewall, segmentation, IDS/IPS, VPN</strong>) and explain wireless network security (WPA2/WPA3)'
    ],
    content: [
      'Review: the <strong>OSI/TCP-IP model</strong>, IP addresses and ports, DNS, DHCP, HTTP/HTTPS',
      'Traffic analysis with <strong>Wireshark</strong> — capturing, filtering and reading packets',
      'Network attacks: sniffing, ARP spoofing, DoS/DDoS, man-in-the-middle (conceptually and in the lab)',
      'Protections: firewall, <strong>VLAN segmentation</strong>, IDS/IPS, VPN, the principle of least privilege and defense in depth',
      'Wireless network security: <strong>WPA2/WPA3</strong> and typical weaknesses (weak passwords, WPS, "evil twin")'
    ],
    sources: [
      ['Wireshark — SampleCaptures (traffic samples)', 'https://wiki.wireshark.org/SampleCaptures'],
      ['TryHackMe — Pre Security path', 'https://tryhackme.com/path/outline/beginner'],
      ['CARNET — Fundamentals of Cyber Protection (handbook, 2025)', 'https://edutorij.carnet.hr/']
    ],
    tasks: [
      {
        badge: 'Task 5',
        title: 'HTTP or HTTPS — who can read your messages?',
        steps: [
          'In the lab, the student starts <strong>Wireshark</strong> on an interface and opens a simple page over HTTP (an example with a vulnerable login form in the local lab).',
          'In the network capture they filter HTTP traffic and observe the login request — can the username and password be seen in readable form?',
          'They repeat the same procedure over <strong>HTTPS</strong>: the traffic is now encrypted and the content cannot be read.',
          'Compare and conclude: why HTTPS protects against sniffing and why public Wi-Fi without encryption is risky.'
        ],
        outcome: 'Two side-by-side network traffic captures (HTTP and HTTPS) clearly showing the difference in the readability of login data; the student explains the role of TLS in protecting traffic.'
      },
      {
        badge: 'Task 6',
        title: 'Traffic detective — spot the attack in the capture',
        steps: [
          'The teacher hands out a prepared <strong>.pcap capture</strong> (from Wireshark SampleCaptures or a custom lab capture) containing suspicious events: ARP spoofing, strange DNS or a DDoS-like pattern.',
          'In Wireshark, students analyze the traffic: using statistics (Statistics → Protocol Hierarchy, Conversations) and filters (<code>arp</code>, <code>dns</code>, <code>icmp</code>) they find anomalies.',
          'For each anomaly they write down: what happened, who the participants are (IP/MAC), and how a defensive system would detect it (IDS rule, alert).',
          'In the final report they propose one defensive measure per attack (firewall rule, segmentation, upgrade to WPA3).'
        ],
        outcome: 'A report with at least two identified anomalies and proposed defensive measures; the student independently uses basic Wireshark filters and statistics.'
      }
    ]
  },
  {
    num: '04',
    name: 'OSINT',
    hrs: 3,
    chips: ['Google dorking', 'metadata', 'geolocation', 'disinformation'],
    outcomes: [
      'explain what <strong>OSINT</strong> is and what it is used for',
      'use public sources to gather information (<strong>advanced search, metadata, geolocation</strong>)',
      'assess the <strong>reliability of sources</strong>',
      'respect <strong>ethics and privacy</strong> (only fictional targets are investigated) and recognize disinformation'
    ],
    content: [
      'Definition of OSINT, the <strong>intelligence cycle</strong> and applications (security, journalism, fact-checking)',
      'Advanced search (<strong>Google dorking</strong>), WHOIS and DNS records, archived versions of pages (Wayback Machine)',
      'File and photo <strong>metadata</strong>, geolocation based on images',
      'Fact-checking and recognizing disinformation, <strong>reverse image search</strong>',
      'Ethics: what is and is not permitted, protecting your own digital footprint. Rule: <strong>real private individuals, colleagues or teachers are never investigated</strong>'
    ],
    sources: [
      ['Bellingcat\'s Online Investigation Toolkit (OSINT tools)', 'https://www.bellingcat.com/toolkit/'],
      ['Trace Labs — OSINT Search Party CTF', 'https://www.tracelabs.org/'],
      ['CARNET — Fundamentals of Cyber Protection (handbook, 2025)', 'https://edutorij.carnet.hr/']
    ],
    tasks: [
      {
        badge: 'Task 7',
        title: 'Fictional target: operation "Digital Trail"',
        steps: [
          'The teacher prepares a fictional person, "Ivana K." — an invented profile with a few publicly available traces: a fake social media profile, a photo with metadata, a made-up company with a website.',
          'Students in teams use only public sources: advanced search (<code>site:</code>, <code>filetype:</code>), image metadata inspection and archived versions of the page.',
          'They enter each finding in a table: source → data → reliability assessment (confirmed / probable / unverifiable).',
          'Report: a profile of the fictional person + an assessment of how much a malicious actor could learn, and 3 measures for reducing one\'s own digital footprint.'
        ],
        outcome: 'A team report with a list of findings and a reliability assessment; the student explains how to reduce their own digital footprint (privacy settings, deleting old accounts, sensible sharing).'
      },
      {
        badge: 'Task 8',
        title: 'Geolocation task: where was this photo taken?',
        steps: [
          'The teacher hands out several photographs prepared for the exercise (a view, details of the surroundings, signs) — the goal is to determine the location solely from publicly visible details in the image.',
          'Students use techniques from <strong>Bellingcat\'s guide</strong>: recognizing objects (mountains, architecture, traffic signs), reverse image search and comparison with maps and satellite imagery.',
          'For each image they record the order of their reasoning: which detail was decisive and how the conclusion could be confirmed.',
          'Discussion of limits: what a published photo reveals about the sender and why metadata is removed before publishing.'
        ],
        outcome: 'For at least one photograph the location is correctly determined with a reasoned sequence of deductions; the student describes the procedure for removing metadata before publishing images.'
      }
    ]
  },
  {
    num: '05',
    name: 'Cryptography',
    hrs: 4,
    chips: ['AES and RSA', 'hash and salt', 'TLS/HTTPS', 'CyberChef'],
    outcomes: [
      'distinguish between <strong>encoding, hashing and encryption</strong>',
      'explain <strong>symmetric (AES)</strong> and <strong>asymmetric (RSA)</strong> algorithms',
      'understand <strong>hash functions, salt</strong> and why passwords are not stored as plain text',
      'explain <strong>digital signatures, certificates and TLS/HTTPS</strong> and recognize common mistakes (custom algorithms, weak keys)'
    ],
    content: [
      'A short history: <strong>the Caesar cipher, Vigenère, Enigma</strong> — why "hiding" evolved into modern cryptography',
      'Symmetric cryptography (<strong>AES</strong>), asymmetric (<strong>RSA</strong> — the basic idea), key exchange',
      'Hash functions (<strong>SHA-256</strong>): one-wayness, collisions, salt and secure password storage',
      'Digital signatures, certificates, PKI, <strong>TLS/HTTPS</strong>',
      'Common mistakes: inventing your own algorithms, keys that are too short, key reuse',
      'Working in <strong>CyberChef</strong>: encoding, hashing and encryption with drag-and-drop "recipes"'
    ],
    sources: [
      ['CyberChef (GCHQ) — data analysis and decoding', 'https://gchq.github.io/CyberChef/'],
      ['TryHackMe — Pre Security path', 'https://tryhackme.com/path/outline/beginner'],
      ['CERT.hr — Safe Booklet (Sigurna knjižica)', 'https://www.cert.hr/sigurna-knjizica/']
    ],
    tasks: [
      {
        badge: 'Task 9',
        title: 'The Caesar cipher in Python — encrypt, decrypt, break',
        steps: [
          'In Python, the student writes functions for the Caesar cipher: encryption, decryption and a <strong>brute-force</strong> printout of all 25 possible keys for a given ciphertext.',
          'Test: encrypt the message "KNOWLEDGE IS THE BEST PROTECTION" with key 11 and pass it to another student who must decrypt it without the key — using only brute force.',
          'Compare with the "cryptography" category on picoCTF/picoGym: the same principles, only with more modern tools (CyberChef, base64, XOR).',
          'Conclusion: a key space of 25 possibilities can be broken in a second — why modern algorithms (AES-256) are practically unbreakable by brute force.'
        ],
        outcome: 'A Python program with three functions (encrypt, decrypt, brute force) and a message successfully decrypted without the key; the student explains why the key space determines resistance to brute force.',
        code: {
          label: 'Help for students (working framework)',
          body: `def caesar(text, key):
    result = []
    for char in text:
        if char.isalpha():
            base = ord("a") if char.islower() else ord("A")
            result.append(chr((ord(char) - base + key) % 26 + base))
        else:
            result.append(char)
    return "".join(result)

message = caesar("KNOWLEDGE IS THE BEST PROTECTION", 11)
print("Encrypted:", message)
for key in range(26):
    print(key, caesar(message, -key))`
        }
      },
      {
        badge: 'Task 10',
        title: 'CyberChef — hash, encoding and a solving recipe',
        steps: [
          'In CyberChef the student calculates the <strong>SHA-256 hash</strong> of two versions of a file: the original and one in which a single letter was changed — they compare and draw conclusions about the sensitivity of a hash (the avalanche effect) and its use for integrity checking.',
          'Then they build a "recipe": a given Base64-encoded message → ROT13 → HEX; the student assembles the chain of operations and decodes the message.',
          'They solve a simple crypto task from the <strong>picoCTF picoGym</strong> "Cryptography" category using CyberChef.',
          'Extra: checking why passwords are not stored as plain text — a simulation: hash a password with and without salt and try searching by a known hash.'
        ],
        outcome: 'Two CyberChef recipes solved (hash + decoding) and one picoCTF crypto task; the student distinguishes a hash (one-way, integrity) from encryption (two-way, confidentiality).'
      }
    ]
  },
  {
    num: '06',
    name: 'OWASP — Web Application Security',
    hrs: 5,
    chips: ['OWASP Top 10:2025', 'SQL injection', 'XSS', 'Juice Shop', 'DVWA'],
    outcomes: [
      'list the main categories of the <strong>OWASP Top 10:2025</strong>',
      'explain how web applications work (<strong>request/response, sessions, cookies</strong>)',
      'recognize <strong>Broken Access Control, Security Misconfiguration, Injection (SQL/XSS), Authentication Failures</strong> vulnerabilities',
      'apply basic fixes (<strong>parameterized queries, input validation and output encoding, access controls</strong>) and work in intentionally vulnerable applications'
    ],
    content: [
      'How web applications work: HTTP request/response, sessions and cookies',
      '<strong>OWASP Top 10:2025</strong> — an overview of the list and what is new (Software Supply Chain Failures, Mishandling of Exceptional Conditions; SSRF is now part of Broken Access Control)',
      'Broken Access Control (A01) — why a "frontend-only" check is not a check',
      'Injection (A05): <strong>SQL injection and XSS</strong> — how they arise and how they are prevented (parameterized queries, validation, output encoding)',
      'Authentication Failures (A07), Security Misconfiguration (A02), Cryptographic Failures (A04) — recognize and fix',
      'Working in intentionally vulnerable applications: <strong>OWASP Juice Shop, DVWA, WebGoat</strong> — on a local computer'
    ],
    sources: [
      ['OWASP Top 10:2025 — list of critical risks', 'https://top10.owasp.org/2025/'],
      ['OWASP Juice Shop — vulnerable application for practice', 'https://owasp.org/projects/juice-shop'],
      ['OWASP Vulnerable Web Applications Directory (DVWA, WebGoat)', 'https://vwad.owasp.org/']
    ],
    tasks: [
      {
        badge: 'Task 11',
        title: 'SQL injection — logging in without the correct password',
        steps: [
          'In a local <strong>DVWA</strong> ("low" level) the student tries to log in as admin with a password they do not know.',
          'In the username field they enter the classic payload: <code>admin" --</code> (or <code>" OR 1=1 --</code>) and observe — the login succeeds without the correct password.',
          'Discussion: why did it work? The SQL query is built by concatenating user input; special characters change the logic of the query (the comment <code>--</code> cancels the password check).',
          'Fix: a side-by-side code example — string concatenation (vulnerable) versus a parameterized query (safe).',
          'Classification of the finding: Injection (A05:2025, CWE-89 SQL Injection) from the OWASP Top 10:2025.'
        ],
        outcome: 'A successful login to the administrator account in DVWA ("low" level); the student explains how limiting the number of login attempts (rate limiting) or a more complex password prevents this kind of attack.',
        code: {
          label: 'Comparison — vulnerable versus safe query',
          body: `# 1) VULNERABLE — the input is concatenated into the SQL statement:
query = f"SELECT * FROM users WHERE name = '{name}' AND password = '{password}'"

# 2) SAFE — parameterized query, the input is never concatenated:
query = "SELECT * FROM users WHERE name = ? AND password = ?"
cursor.execute(query, (name, password))`
        }
      },
      {
        badge: 'Task 12',
        title: 'XSS — steal a "cookie" from Juice Shop',
        steps: [
          'In a locally run <strong>OWASP Juice Shop</strong> the student first finds the hidden "score board" page with the list of challenges (one of the easier challenges).',
          'In the product search field they enter a simple XSS payload: <code>&lt;img src=x onerror=alert(1)&gt;</code> and observe the script executing in the browser.',
          'They extend the task: they document why it happened — user input is embedded directly into HTML without encoding (DOM XSS).',
          'Fix: a code comparison — direct embedding (vulnerable) versus output encoding (safe).',
          'Classification of the finding: Injection (A05:2025, CWE-79 Cross-site Scripting) from the OWASP Top 10:2025; a discussion of the danger of session cookie theft.'
        ],
        outcome: 'The XSS exercise in Juice Shop completed, with the cause and the output-encoding fix documented; the student explains the difference between input validation and output encoding.',
        code: {
          label: 'Comparison — output encoding',
          body: `# 1) VULNERABLE — the input goes straight into HTML:
print(f"<p>Hello, {name}</p>")

# 2) SAFE — special characters are encoded:
from html import escape
print(f"<p>Hello, {escape(name)}</p>")`
        }
      }
    ]
  },
  {
    num: '07',
    name: 'Cloud security',
    hrs: 3,
    chips: ['IaaS/PaaS/SaaS', 'shared responsibility', 'IAM', 'flAWS.cloud'],
    outcomes: [
      'explain the service models (<strong>IaaS/PaaS/SaaS</strong>) and the <strong>shared responsibility</strong> model',
      'describe the role of <strong>identity and access management (IAM)</strong>, the principle of least privilege and MFA',
      'recognize typical configuration mistakes (publicly accessible buckets, leaked keys, overly broad permissions) and propose measures for data protection, encryption and logging'
    ],
    content: [
      'What the cloud is and why everyone uses it — <strong>IaaS/PaaS/SaaS</strong>',
      'The shared responsibility model: security "in" the cloud vs. security "of" the cloud (the AWS model as an example)',
      '<strong>Identity and access management (IAM)</strong>, the principle of least privilege, MFA',
      'Common incidents: publicly accessible S3 data buckets, leaked access keys, overly broad permissions',
      'Data protection, encryption, logging, compliance basics',
      'Educational challenges: <strong>flAWS.cloud and CloudGoat</strong>; analysis of actually documented incidents'
    ],
    sources: [
      ['AWS — Shared Responsibility Model', 'https://aws.amazon.com/compliance/shared-responsibility-model/'],
      ['flAWS challenge — educational AWS challenges', 'http://flaws.cloud/'],
      ['CloudGoat (Rhino Security Labs) — vulnerable AWS environment', 'https://rhinosecuritylabs.com/aws/cloudgoat-vulnerable-design-aws-environment/'],
      ['TryHackMe — Pre Security path', 'https://tryhackme.com/path/outline/beginner']
    ],
    tasks: [
      {
        badge: 'Task 13',
        title: 'flAWS.cloud — a public bucket left unlocked',
        steps: [
          'The student solves the first level of the flAWS challenge (flaws.cloud): they discover the first subdomain using publicly available tools (e.g. the AWS CLI or the web interface for S3).',
          'With the help of the official hints they reach the solution and explain why the bucket is publicly accessible and what is wrong with the access configuration.',
          'For each misconfiguration found they write: cause → consequence → fix (disable public access, enable encryption, least-privilege IAM policy).',
          'Discussion: the shared responsibility model — who is responsible for this failure, the service provider or the customer?'
        ],
        outcome: 'The first level of the flAWS challenge solved with the cause and fix documented; the student explains that misconfiguration, not the platform itself, causes most cloud data leaks.'
      },
      {
        badge: 'Task 14',
        title: 'Build a secure configuration checklist',
        steps: [
          'In teams they study one publicly documented incident of data leaking from a public bucket (the teacher picks a current example from the news or a cert.hr warning).',
          'They extract: what leaked, what the cause was (misconfiguration, key, permissions) and what the consequences were for the organization.',
          'Based on the AWS shared responsibility model and CloudGoat vulnerabilities they put together a checklist: MFA for all users, least privilege, encryption, logging, checking public access to buckets.',
          'They present the list to the class and compare — whose list is more complete.'
        ],
        outcome: 'A checklist with at least 6 secure-configuration items and a short presentation of the incident analysis; the student explains the shared responsibility model with a concrete example.'
      }
    ]
  },
  {
    num: '08',
    name: 'Reverse Engineering',
    hrs: 4,
    chips: ['Ghidra', 'strings', 'GDB', 'crackme', 'Python bytecode'],
    outcomes: [
      'explain what reverse engineering is and where it is applied (malware analysis, security research, understanding formats)',
      'understand the path from <strong>source code to an executable program</strong>',
      'analyze a simple program using <strong>static analysis</strong> (strings, Ghidra) and <strong>dynamic analysis</strong> (debugger) and explain the legal context (licenses, copyright)'
    ],
    content: [
      'Applications of reverse engineering and <strong>legal aspects</strong> (licenses, copyright; real malware is not analyzed — only educational samples)',
      'Compilation: from source code to a binary file, the basics of machine code and assembly (overview)',
      'Static analysis: <strong>strings</strong>, file inspection, disassembler/decompiler (<strong>Ghidra</strong>)',
      'Dynamic analysis: debugger (<strong>GDB</strong>), tracing execution',
      'Protections and obfuscation (basic idea)',
      'Exercises: beginner <strong>crackme</strong> tasks, Python bytecode, the CTF "reversing" category'
    ],
    sources: [
      ['Ghidra — the NSA\'s open-source reverse engineering tool', 'https://ghidra-sre.org/'],
      ['picoCTF (Carnegie Mellon University) — CTF for secondary school students', 'https://picoctf.org/'],
      ['TryHackMe — Pre Security path', 'https://tryhackme.com/path/outline/beginner']
    ],
    tasks: [
      {
        badge: 'Task 15',
        title: 'Crackme 1 — the password in a string',
        steps: [
          'The teacher hands out a prepared small Linux program, crackme1 (source code in the curriculum appendix, compile with: <code>gcc -O0 -o crackme1 crackme1.c</code>).',
          'The student first tries to run the program and enter a wrong password — the program denies access.',
          'First static analysis: <code>strings -a crackme1</code> — students look for suspicious strings; the password and the message with the FLAG are visible (the program was compiled without optimization, so the strings are directly visible).',
          'Second analysis: open the program in <strong>Ghidra</strong>, find the main function and the decompiled comparison call — see the exact logic of the check (comparison against a constant string).',
          'Conclusion: storing a secret as plain text in a binary file is a mistake — the program is "broken" by a simple string search.'
        ],
        outcome: 'The correct password found by two methods (strings and Ghidra decompilation); the student explains why static analysis is effective against a poorly implemented secret check.',
        code: {
          label: 'Task source code (appendix: crackme1.c)',
          body: `#include <stdio.h>
#include <string.h>

int main(void) {
    char input[64];
    printf("Enter password: ");
    if (scanf("%63s", input) != 1) return 1;
    if (strcmp(input, "KnowledgeIsPower26") == 0)
        printf("Correct! FLAG{crackme1_solved}\\n");
    else
        printf("Wrong password.\\n");
    return 0;
}`
        },
        advanced: 'Advanced task: try the same on crackme2.c, where the password is not stored as plain text but checked in an XOR-masked form — the solution requires decompilation in Ghidra and an understanding of the XOR operation.'
      },
      {
        badge: 'Task 16',
        title: 'Python bytecode — what does this .pyc do?',
        steps: [
          'The student writes a short Python program with a simple hidden message (a function that checks the input and prints a message) and compiles it to bytecode: <code>python3 -m py_compile program.py</code> (this creates <code>__pycache__/program.cpython-*.pyc</code>).',
          'They then delete the original .py file — only the .pyc remains of the program.',
          'Task: reveal the hidden message working only with the .pyc file — tools: strings, the Python dis module (disassembler) or a free decompiler; compare the readability of the results.',
          'Compare with the "Reverse Engineering" category on picoCTF picoGym — it has ready-made tasks of this type.',
          'Conclusion: compilation is not encryption, bytecode is easily reversible — program protection (obfuscation, licensing) is a separate topic.'
        ],
        outcome: 'The message decompiled from the .pyc file with an explanation of the tools used; the student distinguishes compilation from encryption and understands the limits of "protection" by bytecode.'
      }
    ]
  },
  {
    num: '09',
    name: 'IoT security',
    hrs: 4,
    chips: ['OWASP IoT Top 10', 'Mirai', 'MQTT', 'segmentation'],
    outcomes: [
      'explain the <strong>specifics and risks of IoT devices</strong>',
      'list the <strong>OWASP IoT Top 10</strong> vulnerabilities (weak/default passwords, insecure network services, lack of secure updates, insecure default settings…)',
      'assess the <strong>security of a smart device</strong>',
      'explain communication protocols (<strong>Wi-Fi, Bluetooth, MQTT</strong>) and their weaknesses and propose protective measures (changing default settings, segmentation, updating)'
    ],
    content: [
      'What IoT is: smart homes, cameras, wearables, industry — why IoT devices are risky (default passwords, infrequent updates, weak encryption)',
      '<strong>OWASP IoT Top 10</strong> — an overview of the list (I1 weak/default passwords, I2 insecure network services, I4 lack of secure updates, I9 insecure default settings…)',
      'Real-world cases: <strong>botnets made up of IoT devices (e.g. Mirai)</strong>',
      'Communication protocols (Wi-Fi, Bluetooth, MQTT) and their security weaknesses',
      'Firmware analysis basics (overview, <strong>IoTGoat</strong> as an educational example) and searching for exposed devices (conceptually)',
      'Protective measures: changing default passwords, network segmentation, regular updates, disabling unnecessary remote access'
    ],
    sources: [
      ['OWASP Internet of Things Project (IoT Top 10)', 'https://owasp.org/projects/internet-of-things'],
      ['OWASP IoTGoat — intentionally vulnerable firmware', 'https://github.com/OWASP/IoTGoat'],
      ['ENISA — Good Practices for Security of IoT', 'https://www.enisa.europa.eu/publications/good-practices-for-security-of-iot-1'],
      ['CARNET — Fundamentals of Cyber Protection (handbook, 2025)', 'https://edutorij.carnet.hr/']
    ],
    tasks: [
      {
        badge: 'Task 17',
        title: 'Security review of a smart device in the classroom',
        steps: [
          'In teams, students review one specific IoT device at school (a smart camera, smart lighting, a smart speaker) or its control app.',
          'For each device they fill in a "risk assessment" based on the OWASP IoT Top 10 categories: default password? (I1), unnecessarily open network services? (I2), does it support secure updates? (I4), what are the default settings? (I9).',
          'They check external signs: can the device be managed without the app, is there a physical factory reset, which permissions does the app request.',
          'For each risk they spot, they propose a concrete measure: change the password, disable remote access, separate onto a dedicated VLAN/guest network, check for updates.'
        ],
        outcome: 'A completed risk assessment for one real device with at least three concrete recommendations; the student applies the OWASP IoT Top 10 categories to a real device.'
      },
      {
        badge: 'Task 18',
        title: 'MQTT simulator — a public topic and a secret channel',
        steps: [
          'In the lab (a Raspberry Pi or ESP32 with the Mosquitto MQTT broker) the teacher starts a simple "smart home": publishing temperature and door status on a public topic (no authentication).',
          'Using any MQTT client, the student subscribes to the topic <code>#</code> (all topics) and observes — they see all the messages from all devices in the system.',
          'Second phase: the teacher enables authentication and encryption on the broker (username/password, TLS) — the student repeats the subscription and confirms they can no longer read without credentials.',
          'Conclusion: a public MQTT topic without authentication is a "public address system"; discussion of architecture — why IoT devices are separated onto dedicated network segments (ENISA recommendation: constrained devices should not communicate directly beyond the local network).'
        ],
        outcome: 'The readability of a public MQTT topic demonstrated and the protection confirmed after authentication was enabled; the student explains why network segmentation and authentication protect the IoT ecosystem.'
      }
    ]
  }
];

/* ---------- Data: sources ---------- */
const SOURCES = [
  {
    group: 'National resources and legislation',
    items: [
      ['CARNET National CERT (cert.hr) — #SurfajSigurnije', 'https://www.cert.hr/'],
      ['CARNET — Fundamentals of Cyber Protection and Threat Recognition (handbook, 2025)', 'https://edutorij.carnet.hr/'],
      ['Hacknite — the National CERT\'s CTF competition for secondary schools', 'https://www.cert.hr/hacknite'],
      ['Hackultet — platform for practicing CTF tasks (CARNET and FER)', 'https://platforma.hackultet.hr/'],
      ['CERT.hr — Safe Booklet (Sigurna knjižica)', 'https://www.cert.hr/sigurna-knjizica/'],
      ['Criminal Code of the Republic of Croatia, Art. 266 — Unauthorized Access', 'https://www.zakon.hr/z/98/kazneni-zakon'],
      ['Cybersecurity Act (OG 14/24) — transposition of the NIS2 Directive', 'https://ncsc.hr/hr/nacionalni-zakonodavni-okvir']
    ]
  },
  {
    group: 'Practice and CTF platforms',
    items: [
      ['TryHackMe — Pre Security path', 'https://tryhackme.com/path/outline/beginner'],
      ['picoCTF (Carnegie Mellon University) — CTF for secondary school students', 'https://picoctf.org/'],
      ['European Cybersecurity Challenge (ECSC)', 'https://europeancybersecuritychallenge.eu/'],
      ['ENISA — ECSC curriculum and education', 'https://www.enisa.europa.eu/topics/education-and-career-path'],
      ['Trace Labs — OSINT Search Party CTF', 'https://www.tracelabs.org/'],
      ["Bellingcat's Online Investigation Toolkit (OSINT tools)", 'https://www.bellingcat.com/toolkit/']
    ]
  },
  {
    group: 'Tools and vulnerable applications',
    items: [
      ['Have I Been Pwned — password breach check', 'https://haveibeenpwned.com/'],
      ['Nmap — documentation (scanme.nmap.org, permitted target)', 'https://nmap.org/book/man-examples.html'],
      ['Wireshark — SampleCaptures (traffic samples)', 'https://wiki.wireshark.org/SampleCaptures'],
      ['CyberChef (GCHQ) — data analysis and decoding', 'https://gchq.github.io/CyberChef/'],
      ['Ghidra — the NSA\'s open-source reverse engineering tool', 'https://ghidra-sre.org/'],
      ['OWASP Top 10:2025 — list of critical web application risks', 'https://top10.owasp.org/2025/'],
      ['OWASP Juice Shop — intentionally vulnerable web application', 'https://owasp.org/projects/juice-shop'],
      ['OWASP Vulnerable Web Applications Directory (DVWA, WebGoat)', 'https://vwad.owasp.org/'],
      ['AWS — Shared Responsibility Model', 'https://aws.amazon.com/compliance/shared-responsibility-model/'],
      ['flAWS challenge — educational challenges on AWS configurations', 'http://flaws.cloud/'],
      ['CloudGoat (Rhino Security Labs) — vulnerable AWS environment', 'https://rhinosecuritylabs.com/aws/cloudgoat-vulnerable-design-aws-environment/'],
      ['OWASP Internet of Things Project (IoT Top 10)', 'https://owasp.org/projects/internet-of-things'],
      ['OWASP IoTGoat — intentionally vulnerable firmware for IoT exercises', 'https://github.com/OWASP/IoTGoat']
    ]
  },
  {
    group: 'Standards and expert recommendations',
    items: [
      ['NIST SP 800-63B — Digital Identity Guidelines: Authentication', 'https://pages.nist.gov/800-63-4/sp800-63b.html'],
      ['MITRE ATT&CK — knowledge base of adversary tactics and techniques', 'https://attack.mitre.org/'],
      ['ENISA — Good Practices for Security of IoT', 'https://www.enisa.europa.eu/publications/good-practices-for-security-of-iot-1'],
      ['Windows Document — Modern Standby / hibernation reference', 'https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/modern-standby']
    ]
  }
];

/* ---------- Render: hours ---------- */
function renderHours() {
  const wrap = document.getElementById('hours-rows');
  const total = MODULES.reduce((s, m) => s + m.hrs, 0);
  const max = Math.max(...MODULES.map(m => m.hrs));
  wrap.innerHTML = MODULES.map(m => `
    <div class="hour-row">
      <span class="hour-row__num">${m.num}</span>
      <div>
        <p class="hour-row__name">${m.name}</p>
        <div class="hour-row__bar"><span style="--w:${(m.hrs / max) * 100}%"></span></div>
      </div>
      <span class="hour-row__hrs">${m.hrs} ${m.hrs === 1 ? 'hour' : 'hours'}</span>
    </div>
  `).join('') + `
    <div class="hour-row hour-row--total">
      <span class="hour-row__num">Σ</span>
      <div><p class="hour-row__name">TOTAL</p></div>
      <span class="hour-row__hrs">${total} hours</span>
    </div>
  `;
}

/* ---------- Render: modules ---------- */
let currentMod = 0;

function renderTabs() {
  const wrap = document.getElementById('mod-tabs');
  wrap.innerHTML = MODULES.map((m, i) => `
    <button class="mod-tab ${i === currentMod ? 'is-active' : ''}" role="tab"
      aria-selected="${i === currentMod}" data-i="${i}">
      ${m.num}<small>${m.name}</small>
    </button>
  `).join('');
  wrap.querySelectorAll('.mod-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentMod = +btn.dataset.i;
      renderTabs();
      renderModule();
    });
  });
}

function esc(s) { return s; }

function escapeHtml(s) {
  return s.replace(/&/g, '&' + 'amp;').replace(/</g, '&' + 'lt;').replace(/>/g, '&' + 'gt;');
}

function renderModule() {
  const m = MODULES[currentMod];
  const detail = document.getElementById('mod-detail');
  detail.innerHTML = `
    <div class="mod-head">
      <span class="mod-head__num" aria-hidden="true">${m.num}</span>
      <div class="mod-head__body">
        <h3 class="mod-head__title">Module ${Number(m.num)}: ${m.name}</h3>
        <div class="mod-head__chips">
          <span class="chip chip--hrs">${m.hrs} ${m.hrs === 1 ? 'hour' : 'hours'}</span>
          ${m.chips.map(c => `<span class="chip">${c}</span>`).join('')}
        </div>
      </div>
    </div>

    <div class="mod-cols">
      <div class="mod-block">
        <p class="mod-block__title">Learning outcomes</p>
        <ul class="tick-list">
          <li>The student will be able to ${m.outcomes.map(esc).join('.</li><li>')}.</li>
        </ul>
      </div>
      <div class="mod-block">
        <p class="mod-block__title">Content</p>
        <ul class="tick-list">
          <li>${m.content.join('</li><li>')}</li>
        </ul>
      </div>
    </div>

    ${m.tasks.map(t => `
      <article class="task">
        <div class="task__head">
          <span class="task__badge">${t.badge}</span>
          <h4 class="task__title">${t.title}</h4>
        </div>
        <ol>${t.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        ${t.code ? `
        <div class="codebox">
          <p class="codebox__label">${t.code.label}</p>
          <pre>${escapeHtml(t.code.body)}</pre>
        </div>` : ''}
        ${t.advanced ? `<div class="task__adv"><strong>Advanced task</strong><p>${t.advanced}</p></div>` : ''}
        <div class="task__outcome"><div><strong>Expected outcome</strong>${t.outcome}</div></div>
      </article>
    `).join('')}

    <div class="mod-block mod-block--izvori">
      <p class="mod-block__title">Sources</p>
      <ul>
        ${m.sources.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}
      </ul>
    </div>
  `;
  document.getElementById('mod-detail').animate(
    [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
    { duration: 300, easing: 'cubic-bezier(0.16,1,0.3,1)' }
  );
}

document.getElementById('mod-prev').addEventListener('click', () => {
  currentMod = (currentMod + MODULES.length - 1) % MODULES.length;
  renderTabs(); renderModule();
});
document.getElementById('mod-next').addEventListener('click', () => {
  currentMod = (currentMod + 1) % MODULES.length;
  renderTabs(); renderModule();
});

/* ---------- Render: sources ---------- */
function renderSources() {
  let n = 0;
  document.getElementById('sources-list').innerHTML = SOURCES.map(g => `
    <div class="src-group">
      <p class="src-group__title">${g.group}</p>
      <div class="src-grid">
        ${g.items.map(it => { n++; return `
          <div class="src-item">
            <span class="src-item__n">${String(n).padStart(2, '0')}</span>
            <p><a href="${it[1]}" target="_blank" rel="noopener">${it[0]}</a></p>
          </div>`; }).join('')}
      </div>
    </div>
  `).join('');
}

/* ---------- Terminal typing ---------- */
function typeTerminal() {
  const cmdEl = document.getElementById('type-cmd');
  const outEl = document.getElementById('type-out');
  const cmd = './start_curriculum --modules 9 --hours 35';
  const lines = [
    ['<span class="ok">[OK]</span> Loaded <strong>9</strong> modules', 500],
    ['<span class="ok">[OK]</span> Prepared <strong>18</strong> practical tasks', 450],
    ['<span class="ok">[OK]</span> Lab: <strong>isolated environment</strong>', 450],
    ['<span class="info">[INFO]</span> Theory 30 % · Practice 70 %', 400],
    ['<span class="ok">[OK]</span> Code of ethics: <strong>active</strong>', 400]
  ];
  let ci = 0;
  const type = () => {
    if (ci < cmd.length) {
      cmdEl.textContent += cmd[ci++];
      setTimeout(type, 34 + Math.random() * 40);
    } else {
      setTimeout(runLines, 500);
    }
  };
  const runLines = () => {
    if (!lines.length) return;
    const [html, delay] = lines.shift();
    const p = document.createElement('p');
    p.innerHTML = html;
    outEl.appendChild(p);
    if (lines.length) setTimeout(runLines, delay);
    else {
      const p2 = document.createElement('p');
      p2.innerHTML = '<span class="t-prompt">$</span> <span class="t-cmd">sudo begin_adventure</span>';
      outEl.appendChild(p2);
    }
  };
  type();
}

/* ---------- Schedule tabs ---------- */
function initSchedTabs() {
  const a = document.getElementById('tab-a'), b = document.getElementById('tab-b');
  const pa = document.getElementById('sched-a'), pb = document.getElementById('sched-b');
  a.addEventListener('click', () => {
    a.classList.add('is-active'); b.classList.remove('is-active');
    a.setAttribute('aria-selected', 'true'); b.setAttribute('aria-selected', 'false');
    pa.classList.remove('is-hidden'); pb.classList.add('is-hidden');
  });
  b.addEventListener('click', () => {
    b.classList.add('is-active'); a.classList.remove('is-active');
    b.setAttribute('aria-selected', 'true'); a.setAttribute('aria-selected', 'false');
    pb.classList.remove('is-hidden'); pa.classList.add('is-hidden');
  });
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  els.forEach(el => io.observe(el));
}

/* ---------- Header scroll ---------- */
function initHeader() {
  const h = document.getElementById('header');
  const onScroll = () => h.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Init ---------- */
renderHours();
renderTabs();
renderModule();
renderSources();
initSchedTabs();
initReveal();
initHeader();
typeTerminal();
