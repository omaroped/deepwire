# VIEWED — net3class frames (30 × AR+EN @390, the broken width; standalone BUILD_ID Y2wsAoUAvFdH-diz4iOV_)

All 15 AR frames opened literal: the served concept dialog body prose is Arabic + whitelisted acronyms only — zero parenthetical English glosses (the class closed on the page). All 15 EN frames' DOM probes quote the served paragraphs with every expected term present (frames-report.json); the 4 EN WARNs are case artifacts (EN prose writes "octets"/"routers"/"resolver"/"subnets"/"symmetric" lowercase mid-sentence — EN bytes untouched, parity-pinned), the 6 EN frames listed below opened literal to confirm.

- ip-address ar: body prose Arabic-only (IP/192.168.1.10 literals); the «(IP Address)» gloss gone from the served <p>.
- ip-address en: opened — "What is an IP address?" body whole, EN terms intact (octets/router lowercase = WARN artifact).
- dns ar: body Arabic + whitelisted DNS/example.com; «(Resolver)/(Root Server)/(Authoritative Server)/(Cache)» all gone.
- dns en: opened — "The Domain Name System (DNS)" header + body whole; lowercase-wording WARN artifact confirmed.
- ports ar: «الجواب هو المنفذ: رقم...» — the «(Port)» gloss gone; Well-Known/Registered/Ephemeral parens gone (probe 0 hits).
- ports en: opened — "One device, many services" body whole, EN carries its terms.
- mac-address ar: body Arabic + the MAC literal 3C:5A:B4:9F:1E:02; «(MAC Address)/(NIC)/(Switches)/(MAC Randomization)» gone.
- mac-address en: probe OK — "MAC Address"/"NIC"/"Switches"/"MAC Randomization" all present in EN prose.
- packets ar: body Arabic; «(Packets)/(Header)/(Payload)/(Sequence Number)» gone; ARPANET → أربانت, LOGIN → لوجين (probe 0 hits).
- packets en: probe OK — Packets/Header/Payload/Sequence Number/ARPANET/LOGIN present in EN.
- nat ar: frame lands on the tour intro card (player start state); the DOM probe quotes the body paragraphs — «(Private IP)/(Translation Table)/(CGNAT)» gone from all served <p>.
- nat en: probe OK — Private IP/Translation Table/CGNAT present in EN.
- dhcp ar: body Arabic; the DORA story keeps Arabic names only — «(Discover)/(Offer)/(Request)/(Lease)» gone; analogy same.
- dhcp en: probe OK — Discover/Offer/Request/Lease/Acknowledge present in EN.
- osi ar: layer list prose Arabic; the eight «(Layer Name)» glosses + «(Encapsulation)» gone; the mnemonic now «يرجى عدم رمي النقانق والبيتزا بعيدًا».
- osi en: probe OK — Physical/Data Link/Transport/Session/Presentation/Application/Encapsulation/Sausage present in EN.
- subnetting ar: «تقسيم الشبكات هو فن...» — «(Subnetting)/(Subnets)/(Broadcast)» gone; Amazon VPC → الشبكة الخاصة الافتراضية على سحابة أمازون.
- subnetting en: opened — "One huge network" body whole; "subnets" lowercase = WARN artifact.
- router-switch ar: body Arabic + whitelisted MAC/IP; «(Frames)/(Layer 2)/(MAC Address Table)/(Router)/(Layer 3)/(Routing Table)/(Broadcast Domains)/(Default Gateway)» gone; Cisco → سيسكو.
- router-switch en: probe OK — Frames/Layer 2/MAC Address Table/Router/Layer 3/Routing Table/Broadcast Domains/Default Gateway/Cisco present in EN.
- tcp-udp ar: body Arabic + whitelisted TCP/UDP/SYN/ACK; «(Three-way Handshake)/(Sequence Numbers)/(Acknowledgments)/(Retransmission)» gone; QUIC → كويك.
- tcp-udp en: probe OK — Three-way Handshake/Sequence Numbers/Acknowledgments/Retransmission/WhatsApp/QUIC/HTTP/3 present in EN.
- http-https ar: the header NOW renders «HTTP و HTTPS» (the title fix live); body «(Client)/(Server)/(Method)/(Headers)/(Status Codes)/(Stateless)/(Cookies)/(Tokens)» gone; Let's Encrypt → لتس إنكربت.
- http-https en: probe OK — Client/Server/Method/Headers/Status Codes/Stateless/Cookies/Tokens/Let's Encrypt/HTTP/1.1/HTTP/2/HTTP/3 present in EN.
- tls ar: body Arabic + whitelisted TLS/ClientHello/ECDHE; «(Handshake)/(Cipher Suites)/(Symmetric)/(Forward Secrecy)» gone; SSL → طبقة المقابس الآمنة, POODLE → بودل, IETF → هيئة هندسة الإنترنت.
- tls en: opened — "Transport Layer Security (TLS)" + cipher suites body whole; "symmetric" lowercase = WARN artifact.
- firewall ar: body Arabic; «(Firewall)/(Rules)/(Stateless)/(Stateful)/(Connection Table)/(Default Deny)/(Deep Packet Inspection)» gone; Morris → موريس, DEC → ديجيتال, XP SP2 → إكس بي حزمة الخدمة الثانية.
- firewall en: probe OK — Firewall/Rules/Stateless/Stateful/Connection Table/Default Deny/Deep Packet Inspection/Morris/DEC/SP2 present in EN.
- vpn ar: body Arabic + whitelisted VPN/IPsec/OpenVPN/WireGuard; «(Encapsulation)» gone; PPTP → بروتوكول الأنفاق من نقطة إلى نقطة; Atlas → أتلس, Mullvad → مولفاد, WARP → وورب.
- vpn en: opened — "Virtual Private Network (VPN)" body whole, EN terms intact.
- Frames-report: frames-report.json carries the per-frame verdict + the quoted host paragraphs (the probe IS the per-frame string proof).
- Shooter: scripts/w2c5-net3-class-shots.mjs (committed, evidence tooling; DW_BASE knob).
