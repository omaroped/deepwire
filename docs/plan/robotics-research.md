# Robotics course research brief (2026-10)

**Context:** DeepWire is regenerating its Arabic-first robotics course (high-school / early-university, no hardware, interactive SVG animation + quiz per concept). This brief is based on 22 web searches of university syllabi, MOOC platforms, ROS 2 ecosystems, K-12 curricula, and 2025-2026 industry trend sources. Research-only output; no code changes.

---

## 1. Source landscape (what top courses teach, with URLs)

**University intro courses** — all converge on: kinematics, control, sensing/perception, motion planning, plus a build project.

| Source | What it covers |
|---|---|
| MIT 2.12 Intro to Robotics (OCW) | Planar/spatial kinematics, dynamics, motion planning, actuators & drives, control components, embedded robot contest — https://ocw.mit.edu/courses/2-12-introduction-to-robotics-fall-2005/pages/syllabus ; emphasis on *physical understanding* of kinematics/dynamics and design/control of arms + mobile robots — https://meche.mit.edu/featured-classes/introduction-robotics |
| CMU 16-311 / 16-281 | Overview of vision, motion planning, mobile mechanisms — https://www.cs.cmu.edu/~16311/current ; student guide confirms: controls, kinematics, motion planning, localization, computer vision — https://github.com/CMU-HKN/CMU-ECE-CS-Guide/blob/master/electives/16311.md |
| CMU 16-831 Robot Learning | ML/deep learning for robotics + reinforcement learning (model-based, model-free) — https://16-831-s24.github.io |
| Stanford CS235 / ME223 | Actuators, sensors, transmissions, rotary/linear motion, mechanisms, electronics, high-level software design, **safety** — https://bulletin.stanford.edu/courses/2245691 ; CS235 lecture list — https://static1.squarespace.com/static/57ef62ed15d5dbf1ae2b9962/t/589fadf32994ca73559853df/1486859778471/brewer_CS_faculty_lunch_CS235_shortened.pdf |
| UIUC ECE 470 | Rigid motions, homogeneous transforms, FK/IK, velocity kinematics, motion planning, trajectory generation — https://ece.illinois.edu/academics/courses/ece470-120158 |

**MOOC specializations:**
- Northwestern **Modern Robotics** (Coursera, 6 courses): foundations of motion (configurations/frames), kinematics, dynamics, planning & control — https://www.coursera.org/specializations/modernrobotics ; course map — https://hades.mech.northwestern.edu/index.php/Modern_Robotics
- **PennX Robotics MicroMasters** (edX, 4 courses incl. "Vision Intelligence and Machine Learning" + "Dynamics and Control"): arms, mobile robots, quadrotors, position/force control, trajectory generation — https://www.edx.org/learn/robotics/university-of-pennsylvania-robotics-dynamics-and-control ; program structure — https://medium.com/penn-engineering/penn-engineering-offers-an-online-micromasters-in-robotics-1cbebe16c01d
- **ColumbiaX Robotics** (edX): two core robot classes — kinematic chains (arms) and mobile bases — https://www.edx.org/learn/robotics/columbia-university-robotics
- edX's own advice: build CS + linear algebra foundations first — https://www.edx.org/learn/robotics

**Industry standard stack (ROS 2):** beginners are told to master nodes, topics, services, actions, **TF (transforms)**, then simulate in Gazebo + RViz — https://www.reddit.com/r/ROS/comments/1qyc814/beginner_in_robotics_looking_for_guidance_to ; official first-steps path — https://docs.ros.org/en/humble/First-Steps.html ; popular paid course "ROS 2 for Beginners (ROS Jazzy 2026)" — https://www.udemy.com/course/ros2-for-beginners/ . Pain point: ROS tutorials assume an Ubuntu install and are the entry barrier for newcomers — https://discourse.openrobotics.org/t/ros-2-tutorials-upgrade-entrance-level-complexity/42926 (good news for DeepWire: browser animation can pre-teach these concepts before students ever install ROS).

**K-12 curricula (what "works" pedagogically):**
- VEX continuum: students "construct and code mechanisms and robots to solve authentic problems, like navigating a warehouse" — https://kb.vex.com/hc/en-us/articles/4402854523668-The-VEX-Continuum ; CMU Robotics Academy VEX courses split into *Coding & Computational Thinking* and *Mechanical Foundations* — https://www.cmu.edu/roboticsacademy/vex/software/mech_v5.html
- LEGO Education: coding + AI through playful problem-solving, K-8 — https://education.lego.com/en-us

**Simulators (what to reference in lessons):** 2026 comparison of Isaac Sim, Gazebo, CoppeliaSim, Webots, MuJoCo — https://www.blackcoffeerobotics.com/blog/which-robot-simulation-software-to-use (Isaac Sim 5.0 went open-source in 2025, strongest for AI/perception); Webots called "a lot more beginner-friendly" than Gazebo — https://discourse.openrobotics.org/t/why-is-gazebo-very-famous-in-the-ros-community-what-about-webots/42459 ; curated list of 180 simulators — https://github.com/knmcguire/best-of-robot-simulators

**Self-taught roadmaps (for sequencing evidence):** Coursera's 2026 roadmap — https://www.coursera.org/resources/robotics-learning-roadmap ; community roadmap: foundations → fundamentals → AI basics → perception → learning — https://github.com/h9-tect/AI-Roadmaps/blob/main/robotics-ai-roadmap.md ; "Ask HN: How do I learn robotics in 2025?" — consensus: start with a simulator — https://news.ycombinator.com/item?id=44158353

---

## 2. Ranked topic list (top 15, ranked by student value)

1. **The Sense–Think–Act loop (perceive → decide → act)**
   - Why: the single unifying mental model; every later lesson hangs off it; matches how university courses structure perception/planning/control (CMU 16-311 overview — https://www.cs.cmu.edu/~16311/current ) and K-12 lesson design ("how a robot can sense stimulus and how to program the robot's response" — https://mybrick.com.au/images/downloads/Your-EdVenture-into-Robotics-10-Lesson-Plans.pdf ).
   - Mental model: robot = loop, not a script. Misconception: robots "decide once" like a flowchart. Difficulty: Low.
2. **Actuators & motors (DC, servo, stepper, brushless)**
   - Why: actuators are half of every robot; MIT 2.12 lectures open with "Actuators and Drives" — https://ocw.mit.edu/courses/2-12-introduction-to-robotics-fall-2005/pages/syllabus ; Stanford ME223 lists actuators/transmissions first — https://bulletin.stanford.edu/courses/2245691 .
   - Mental model: motor = electricity → rotation; servo = position-controlled; stepper = precise steps. Misconception: motors know their own position (they don't without encoders). Difficulty: Low-Med.
3. **Sensors: proprioceptive vs exteroceptive (encoder, IMU, ultrasonic, camera, LiDAR)**
   - Why: perception is where modern robots differentiate; clear taxonomy exists — proprioceptive sensors measure the robot itself, exteroceptive the world — https://www.thinkautonomous.ai/blog/types-of-sensors/ ; full sensor catalog (camera, LiDAR, force-torque, tactile, IMU, encoders) — https://www.roboticscenter.ai/learn/robot-sensors-guide ; indoor mobile-robot sensing review — https://pmc.ncbi.nlm.nih.gov/articles/PMC10893033 .
   - Mental model: body-senses vs world-senses; every sensor = a different question answered. Misconception: one perfect sensor exists (each has failure modes: "LiDAR struggles with reflective surfaces. Encoders drift. IMUs accumulate errors." — https://akshetpatel.substack.com/p/how-robots-use-multiple-sensors-together ). Difficulty: Low-Med.
4. **Open-loop vs closed-loop control + PID intuition**
   - Why: control is the heartbeat of robotics; FIRST Robotics (WPILib) teaches PID conceptually to high-schoolers — https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/introduction-to-pid.html ; open vs closed loop explained for robot builders — https://roverrobotics.com/blogs/guides/open-loop-vs-closed-loop and https://www.mroelectric.com/blog/closed-loops-vs-open-loop-control-system .
   - Mental model: feedback = compare goal to measurement, correct the error, every cycle. PID = present/past/future error. Misconception: closed loop is always better (open loop preferred for high-speed/teleop — https://roverrobotics.com/blogs/guides/open-loop-vs-closed-loop ). Difficulty: Med.
5. **Coordinate frames & transforms (TF)**
   - Why: the #1 hidden prerequisite; ROS beginners cite TF as a core concept to master — https://www.reddit.com/r/ROS/comments/1qyc814/beginner_in_robotics_looking_for_guidance_to ; Northwestern course 1 is literally "Foundations of Robot Motion" (configurations & frames) — https://hades.mech.northwestern.edu/index.php/Modern_Robotics .
   - Mental model: every measurement is "relative to some frame"; a transform = translate + rotate. Misconception: there is one absolute "true" position. Difficulty: Med (abstract → perfect for animation).
6. **Degrees of freedom & forward kinematics**
   - Why: explains why arms have 6-7 joints; FK = computing end-effector pose from joint angles — https://www.mathworks.com/discovery/inverse-kinematics.html ; friendly intro — https://irisdynamics.com/articles/forward-and-inverse-kinematics .
   - Mental model: chain of joints; each joint angle pushes the gripper somewhere new. Misconception: more joints = always better (more DOF = more complexity). Difficulty: Med.
7. **Inverse kinematics**
   - Why: the "magic" behind every pick-and-place; IK is one of the "two main ingredients of robotics" alongside PID — https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2021.631159/full ; harder than FK due to non-linear equations, multiple/no solutions, singularities — https://eureka.patsnap.com/article/why-inverse-kinematics-is-harder-than-forward-kinematics-singularities-explained .
   - Mental model: FK = joints→hand (easy, unique); IK = hand→joints (hard, ambiguous). Misconception: IK has exactly one answer. Difficulty: Med-High.
8. **Odometry & localization (drift, bayesian/particle-filter intuition)**
   - Why: "where am I?" is the core mobile-robot question; particle filters estimate a probability distribution over robot states with multiple hypotheses — https://amrl.cs.utexas.edu/interactive-particle-filters ; beginner-friendly guide — https://medium.com/@sophiezhao_2990/particle-filter-c3f198810002 ; lecture using odometry motion model + particles — https://natanaso.github.io/ece276a2020/ref/ECE276A_9_ParticleFilterSLAM.pdf .
   - Mental model: belief cloud that shrinks with measurements, grows with motion. Misconception: GPS solves localization everywhere (indoor robots can't use it; they fuse IMU+encoders+LiDAR — https://thomasthelliez.com/blog/what-is-sensor-fusion-in-robotics ). Difficulty: Med-High.
9. **Mapping & SLAM (conceptual)**
   - Why: chicken-and-egg problem (need map to localize, need pose to map) is a memorable puzzle; SLAM underpins warehouse AMRs and robot vacuums. Survey/teaching material — https://patrickyoussef.com/projects/pf-slam .
   - Mental model: build map and localize simultaneously — like exploring a dark room. Misconception: robots are pre-given maps. Difficulty: Med-High (keep conceptual, skip math).
10. **Path planning (A*, RRT, potential fields)**
    - Why: visible, game-like, highly animatable; classic problem statement "robot navigating between point A and B" — https://theclassytim.medium.com/robotic-path-planning-rrt-and-rrt-212319121378 ; RRT samples random states and connects them — https://www.mathworks.com/help/nav/ug/plan-mobile-robot-paths-using-rrt.html ; CMU motion-planning lecture — https://www.cs.cmu.edu/~motionplanning/lecture/lec20.pdf ; potential fields (goal attracts, obstacle repels) — https://www.sciencedirect.com/science/article/abs/pii/S1877750322002964 .
    - Mental model: search a graph vs sample randomly vs roll downhill. Misconception: the shortest path is always the best path. Difficulty: Med.
11. **State machines & behavior design**
    - Why: students' first "architecture" lesson; FSMs specify conditions for state changes and actions — https://link.springer.com/chapter/10.1007/978-3-319-62533-1_4 ; modern industry moved toward behavior trees for reactivity/modularity — https://arxiv.org/html/2405.16137v1 and practical comparison — https://www.polymathrobotics.com/blog/state-machines-vs-behavior-trees ; historic grounding in Brooks' subsumption architecture (networks of FSMs) — https://people.csail.mit.edu/brooks/papers/AIM-1091.pdf .
    - Mental model: robot moods = states; transitions = events. Misconception: one giant if/else is a fine architecture. Difficulty: Low-Med.
12. **Computer vision for robots (pixels → features → detection)**
    - Why: cameras are the cheapest richest sensor; Penn built a whole MicroMasters course on "Vision Intelligence and Machine Learning" — https://medium.com/penn-engineering/penn-engineering-offers-an-online-micromasters-in-robotics-1cbebe16c01d ; OpenCV learning path (edge detection → object detection) — https://opencv.org/top-computer-vision-projects/ and https://machinelearningmastery.com/the-beginners-guide-to-computer-vision-with-python/ .
    - Mental model: image = grid of numbers; vision = turning pixels into meaning. Misconception: robots "see" like humans. Difficulty: Med.
13. **ROS 2 & the robot software stack (nodes, topics, TF) + simulation**
    - Why: ROS 2 is the de-facto industry standard; core concepts = nodes/topics/services/actions/TF — https://www.reddit.com/r/ROS/comments/1qyc814/beginner_in_robotics_looking_for_guidance_to ; official docs — https://docs.ros.org/en/humble/First-Steps.html ; simulators (Gazebo/Isaac/Webots) let students practice without hardware — https://www.blackcoffeerobotics.com/blog/which-robot-simulation-software-to-use .
    - Mental model: robot software = many small programs talking over messages. Misconception: ROS is an operating system for the robot's motors (it's middleware). Difficulty: Med (teach conceptually, no install).
14. **AI/ML in robotics: reinforcement learning & VLA foundation models**
    - Why: the frontier; CMU 16-831 teaches RL for robotics — https://16-831-s24.github.io ; VLA models = multimodal models mapping vision+language → robot actions — https://arxiv.org/html/2405.14093v5 ; CVPR 2025 embodied-AI challenges center on foundation models — https://embodied-ai.org/cvpr2025 ; curated physical-AI reading list — https://github.com/keon/awesome-physical-ai .
    - Mental model: program vs train; VLA = "eyes + language + hands" in one model. Misconception: ChatGPT can drive a robot (LLMs need embodiment layers). Difficulty: Med (conceptual).
15. **Applications, safety & ethics (cobots, AMRs, AVs, humanoids)**
    - Why: motivation + responsible-use framing; safety is in university syllabi (Stanford ME223 lists safety — https://bulletin.stanford.edu/courses/2245691 ) and codified in ISO 10218 / ISO/TS 15066 for cobots — https://www.sensoryrobotics.com/post/collaborative-robot-safety-standards-explained and https://www.automate.org/robotics/blogs/updated-iso-10218-faq ; UR safety FAQ — https://www.universal-robots.com/articles/ur/safety/safety-faq/ .
    - Mental model: a robot isn't collaborative in isolation — the *application* is certified safe. Misconception: Asimov's laws are real engineering (they're fiction; real safety = standards, force limits, speed-and-separation monitoring). Difficulty: Low.

*Demoted on purpose:* robot history and Asimov's laws (current DeepWire content) appear in **no** modern university syllabus surveyed above — fold a 2-minute history hook into lesson 1 and the ethics angle into topic 15 rather than spending whole lessons.

---

## 3. Recommended sequencing (3 phases × 5 concepts)

**Phase 1 — "What makes a robot move" (concrete, tangible, zero math)**
1. Sense–Think–Act loop — the spine of the whole course; everything else is one of its three boxes.
2. Actuators & motors — the Act box first: motors are visual and intuitive in SVG.
3. Sensors — the Sense box: pairs naturally with actuators (input vs output).
4. Open vs closed loop + PID — closes the loop between sensing and acting; the first "aha" of real robotics.
5. State machines & behavior design — packages Phase 1 into a programmable behavior students can mentally "run".

**Phase 2 — "Space, motion & knowing where you are" (geometric reasoning)**
6. Coordinate frames & transforms — the vocabulary needed before kinematics or localization.
7. DOF & forward kinematics — apply frames to a robot arm; chains of transforms.
8. Inverse kinematics — flip the problem; introduces ambiguity/singularity with animation.
9. Odometry & localization — back to mobile robots; why wheel counts drift; belief clouds.
10. Mapping & SLAM — the capstone puzzle of Phase 2 (map + localize together).
11. Path planning — now that the robot knows where it is, decide where to go (A* → potential fields → RRT).

**Phase 3 — "The modern robot stack" (from student to 2026 practitioner)**
12. Computer vision — upgrade the "sense" box from range data to cameras and neural detection.
13. ROS 2 & simulation — connect all previous concepts to how real robots are actually built (nodes, topics, TF) and tested (Gazebo/Isaac/Webots).
14. AI/ML in robotics: RL & VLA models — show how the Sense-Think-Act loop is being replaced/learned end-to-end.
15. Applications, safety & ethics — cobots, warehouses, AVs, humanoids; grounds the course in the world students see in the news and answers "why did we learn all this?".

Rationale for boundaries: Phase 1 needs no math (matches VEX/LEGO hands-on pedagogy — https://kb.vex.com/hc/en-us/articles/4402854523668-The-VEX-Continuum ); Phase 2 matches the geometry core of Northwestern Modern Robotics courses 1-2 and MIT 2.12 (https://www.coursera.org/specializations/modernrobotics , https://ocw.mit.edu/courses/2-12-introduction-to-robotics-fall-2005/pages/syllabus ); Phase 3 mirrors the graduate/frontier layer (CMU 16-831 — https://16-831-s24.github.io ) plus industry practice (ROS 2 — https://docs.ros.org/en/humble/First-Steps.html ).

---

## 4. Hardest points & how visualization helps each

| Hard point (evidence) | Why it's hard | What the SVG animation should do |
|---|---|---|
| **Kinematics math** — "the hardest part was always the algebra and mathematical tools" — https://www.reddit.com/r/robotics/comments/71y6v2/is_learning_kinematics_considered_difficult | Abstract trig + matrix notation before any visual anchor | Drag a joint slider → watch link angles and gripper (x,y) update live; show the triangle being solved |
| **IK ambiguity & singularities** — non-linear equations, multiple/no solutions — https://eureka.patsnap.com/article/why-inverse-kinematics-is-harder-than-forward-kinematics-singularities-explained | Students expect one answer | Animate elbow-up vs elbow-down reaching the same point; let arm fall into a singularity (arm straightens, control lost) |
| **Coordinate frames / TF** — core ROS 2 hurdle — https://www.reddit.com/r/ROS/comments/1qyc814/beginner_in_robotics_looking_for_guidance_to | Invisible, abstract; no physical object to point at | Overlay colored axes on a robot; step through transform chaining frame-by-frame; freeze/scrub time |
| **Closed-loop & PID tuning** — conceptual+mathematical — https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/introduction-to-pid.html | Three interacting gains; feedback delay is dynamic | Show overshoot/oscillation as P/I/D sliders move; plot error over time alongside the robot |
| **Localization / particle filters** — probability over positions — https://amrl.cs.utexas.edu/interactive-particle-filters | Probability + geometry at once | Animate a cloud of particles collapsing when the robot "sees" a landmark, spreading while blind |
| **SLAM chicken-and-egg** — https://patrickyoussef.com/projects/pf-slam | Two unknowns coupled | Split-screen: map being drawn vs belief cloud, both improving per loop iteration |
| **Open vs closed loop** — subtle; open loop sometimes preferred — https://roverrobotics.com/blogs/guides/open-loop-vs-closed-loop | Looks identical until a disturbance | Inject a wall/push disturbance and show open-loop robot crashing vs closed-loop correcting |
| **ROS 2 architecture** — nodes/topics/TF abstract; tutorial entry barrier (Ubuntu install) — https://discourse.openrobotics.org/t/ros-2-tutorials-upgrade-entrance-level-complexity/42926 | No hardware/lab assumed in DeepWire | Animate messages as moving envelopes between node boxes; TF as animated coordinate arrows |

General pattern: courses fail when they present equations before motion. Every source above that teaches well (WPILib, UT Austin interactive filters — https://amrl.cs.utexas.edu/interactive-particle-filters , MathWorks IK page — https://www.mathworks.com/discovery/inverse-kinematics.html ) leads with a picture/interactive element. DeepWire's format is a direct answer to the #1 complaint.

---

## 5. 2025-2026 trends worth one lesson each

1. **Embodied AI & VLA (vision-language-action) models** — VLAs map vision+language directly to robot actions — https://arxiv.org/html/2405.14093v5 ; the CVPR 2025 embodied-AI workshop is built around foundation models — https://embodied-ai.org/cvpr2025 . Lesson: "What if the Think box were a giant neural network?"
2. **Humanoid robots** — the four platforms worth knowing in 2026: Boston Dynamics Atlas, Figure 03, Tesla Optimus Gen 3, Unitree H2 — https://www.ctco.blog/posts/humanoid-robots-state-of-the-art-2026 ; Unitree shipped ~5,500 humanoid units in 2025 — https://ifactoryapp.com/industries/manufacturing-plant/humanoid-robots-manufacturing-floors-2026 ; but Gartner predicts fewer than 20 companies will deploy humanoids at scale by 2028 — https://www.therobotreport.com/gartner-predicts-fewer-than-20-companies-will-deploy-humanoids-at-scale-by-2028/ (good "hype vs reality" lesson).
3. **Warehouse & logistics robotics (AMRs)** — cameras identify pallets, LiDAR measures geometry, IMUs aid navigation in warehouse AMRs — https://www.e-consystems.com/blog/camera/applications/how-multi-sensor-fusion-of-camera-lidar-and-imu-drives-reliable-amr-operation ; VEX even builds its curriculum around warehouse navigation — https://kb.vex.com/hc/en-us/articles/4402854523668-The-VEX-Continuum . Perfect capstone scenario tying SLAM+planning+vision together.
4. **Collaborative robots & safety standards** — updated ISO 10218 (2025) formalizes that safety is a property of the application, not the robot — https://www.automate.org/robotics/blogs/updated-iso-10218-faq ; standards map — https://www.sensoryrobotics.com/post/collaborative-robot-safety-standards-explained .
5. **Simulation-first robotics ("sim-to-real")** — Isaac Sim open-sourced in 2025 and leads for AI/perception training — https://www.blackcoffeerobotics.com/blog/which-robot-simulation-software-to-use ; HN consensus: start robotics in simulation — https://news.ycombinator.com/item?id=44158353 . Lesson: "Why train robots in fake worlds?"

---

## 6. Sources (URL list)

**University courses**
- https://ocw.mit.edu/courses/2-12-introduction-to-robotics-fall-2005/pages/syllabus
- https://meche.mit.edu/featured-classes/introduction-robotics
- https://www.cs.cmu.edu/~16311/current
- https://github.com/CMU-HKN/CMU-ECE-CS-Guide/blob/master/electives/16311.md
- https://16-831-s24.github.io
- https://bulletin.stanford.edu/courses/2245691
- https://static1.squarespace.com/static/57ef62ed15d5dbf1ae2b9962/t/589fadf32994ca73559853df/1486859778471/brewer_CS_faculty_lunch_CS235_shortened.pdf
- https://ece.illinois.edu/academics/courses/ece470-120158

**MOOCs & roadmaps**
- https://www.coursera.org/specializations/modernrobotics
- https://hades.mech.northwestern.edu/index.php/Modern_Robotics
- https://www.edx.org/learn/robotics/university-of-pennsylvania-robotics-dynamics-and-control
- https://medium.com/penn-engineering/penn-engineering-offers-an-online-micromasters-in-robotics-1cbebe16c01d
- https://www.edx.org/learn/robotics/columbia-university-robotics
- https://www.edx.org/learn/robotics
- https://www.coursera.org/resources/robotics-learning-roadmap
- https://github.com/h9-tect/AI-Roadmaps/blob/main/robotics-ai-roadmap.md
- https://news.ycombinator.com/item?id=44158353

**ROS 2 & simulation**
- https://docs.ros.org/en/humble/First-Steps.html
- https://www.reddit.com/r/ROS/comments/1qyc814/beginner_in_robotics_looking_for_guidance_to
- https://www.udemy.com/course/ros2-for-beginners/
- https://discourse.openrobotics.org/t/ros-2-tutorials-upgrade-entrance-level-complexity/42926
- https://discourse.openrobotics.org/t/why-is-gazebo-very-famous-in-the-ros-community-what-about-webots/42459
- https://www.blackcoffeerobotics.com/blog/which-robot-simulation-software-to-use
- https://github.com/knmcguire/best-of-robot-simulators

**K-12 curricula**
- https://www.vexrobotics.com/
- https://kb.vex.com/hc/en-us/articles/4402854523668-The-VEX-Continuum
- https://www.cmu.edu/roboticsacademy/vex/software/mech_v5.html
- https://education.lego.com/en-us
- https://mybrick.com.au/images/downloads/Your-EdVenture-into-Robotics-10-Lesson-Plans.pdf

**Control, kinematics, localization, planning**
- https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/introduction-to-pid.html
- https://roverrobotics.com/blogs/guides/open-loop-vs-closed-loop
- https://www.mroelectric.com/blog/closed-loops-vs-open-loop-control-system
- https://www.mathworks.com/discovery/inverse-kinematics.html
- https://irisdynamics.com/articles/forward-and-inverse-kinematics
- https://www.reddit.com/r/robotics/comments/71y6v2/is_learning_kinematics_considered_difficult
- https://eureka.patsnap.com/article/why-inverse-kinematics-is-harder-than-forward-kinematics-singularities-explained
- https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2021.631159/full
- https://amrl.cs.utexas.edu/interactive-particle-filters
- https://medium.com/@sophiezhao_2990/particle-filter-c3f198810002
- https://natanaso.github.io/ece276a2020/ref/ECE276A_9_ParticleFilterSLAM.pdf
- https://patrickyoussef.com/projects/pf-slam
- https://theclassytim.medium.com/robotic-path-planning-rrt-and-rrt-212319121378
- https://www.mathworks.com/help/nav/ug/plan-mobile-robot-paths-using-rrt.html
- https://www.cs.cmu.edu/~motionplanning/lecture/lec20.pdf
- https://www.sciencedirect.com/science/article/abs/pii/S1877750322002964
- https://link.springer.com/chapter/10.1007/978-3-319-62533-1_4
- https://arxiv.org/html/2405.16137v1
- https://www.polymathrobotics.com/blog/state-machines-vs-behavior-trees
- https://people.csail.mit.edu/brooks/papers/AIM-1091.pdf

**Sensors, perception, CV**
- https://www.thinkautonomous.ai/blog/types-of-sensors/
- https://www.roboticscenter.ai/learn/robot-sensors-guide
- https://thomasthelliez.com/blog/what-is-sensor-fusion-in-robotics
- https://akshetpatel.substack.com/p/how-robots-use-multiple-sensors-together
- https://pmc.ncbi.nlm.nih.gov/articles/PMC10893033
- https://roboflow.com/blog/robotics-perception-stacks
- https://opencv.org/top-computer-vision-projects/
- https://machinelearningmastery.com/the-beginners-guide-to-computer-vision-with-python/
- https://www.e-consystems.com/blog/camera/applications/how-multi-sensor-fusion-of-camera-lidar-and-imu-drives-reliable-amr-operation

**AI/robotics frontier, humanoids, safety**
- https://arxiv.org/html/2405.14093v5
- https://embodied-ai.org/cvpr2025
- https://github.com/keon/awesome-physical-ai
- https://www.ctco.blog/posts/humanoid-robots-state-of-the-art-2026
- https://ifactoryapp.com/industries/manufacturing-plant/humanoid-robots-manufacturing-floors-2026
- https://www.therobotreport.com/gartner-predicts-fewer-than-20-companies-will-deploy-humanoids-at-scale-by-2028/
- https://www.idtechex.com/en/research-report/humanoid-robots/1093
- https://www.automate.org/robotics/blogs/updated-iso-10218-faq
- https://www.sensoryrobotics.com/post/collaborative-robot-safety-standards-explained
- https://www.universal-robots.com/articles/ur/safety/safety-faq/
