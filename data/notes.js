/* Notes content (slides, chapters, diagrams) copied unchanged from the notes site. Used by Export notes. */
(function(){
const SLIDES={};
const QBANK=[];      // past-paper questions; one file per exam session (see /*QBANK*/ below)
const SESSIONS=[];   // {id:"m26",name:"February/March 2026"}
/* data/chapters.js */
/* helpers: P(id, syllabus wording, bullets, extra) makes one block per syllabus point.
   id is C (Core) or S (Supplement) + the syllabus number, e.g. "C3" or "S9".
   Write equations as {{ v = s / t }}. Start a bullet with "§ " if it repeats mark-scheme wording. */
function P(id,name,bullets,extra){return Object.assign({id:id,lv:(id[0]==="S"?"S":"C"),name:name,bullets:bullets||[]},extra||{});}
function SL(num,title,blocks){return {num:num,title:title,blocks:blocks};}
const CHAPTERS=[
 {n:1,t:"Motion, forces and energy",sections:[
  {id:"1.1",t:"Physical quantities and measurement techniques",points:2,built:true},
  {id:"1.2",t:"Motion",points:3,built:true},
  {id:"1.3",t:"Mass and weight",points:1,built:true},
  {id:"1.4",t:"Density",points:1,built:true},
  {id:"1.5",t:"Forces",points:5,built:true},
  {id:"1.6",t:"Momentum",points:1,built:true},
  {id:"1.7",t:"Energy, work and power",points:3,built:true},
  {id:"1.8",t:"Pressure",points:1,built:true}]},
 {n:2,t:"Thermal physics",sections:[
  {id:"2.1",t:"Kinetic particle model of matter",points:3,built:true},
  {id:"2.2",t:"Thermal properties and temperature",points:3,built:true},
  {id:"2.3",t:"Transfer of thermal energy",points:4,built:true}]},
 {n:3,t:"Waves",sections:[
  {id:"3.1",t:"General properties of waves",points:2,built:true},
  {id:"3.2",t:"Light",points:4,built:true},
  {id:"3.3",t:"Electromagnetic spectrum",points:2,built:true},
  {id:"3.4",t:"Sound",points:2,built:true}]},
 {n:4,t:"Electricity and magnetism",sections:[
  {id:"4.1",t:"Simple phenomena of magnetism",points:2,built:true},
  {id:"4.2",t:"Electrical quantities",points:5,built:true},
  {id:"4.3",t:"Electric circuits",points:3,built:true},
  {id:"4.4",t:"Electrical safety",points:1,built:true},
  {id:"4.5",t:"Electromagnetic effects",points:6,built:true}]},
 {n:5,t:"Nuclear physics",sections:[
  {id:"5.1",t:"The nuclear model of the atom",points:2,built:true},
  {id:"5.2",t:"Radioactivity",points:5,built:true}]},
 {n:6,t:"Space physics",sections:[
  {id:"6.1",t:"The Earth and the Solar System",points:3,built:true},
  {id:"6.2",t:"Stars and the Universe",points:3,built:true}]}
];
const ROWS=[3,2,1]; // cards per row on the home page; the Tips card joins the last row

/* data/ch1.js */
SLIDES["1.1"]=[
SL("1.1 A","Measuring length, volume and time",[
 P("C1","Describe the use of rulers and measuring cylinders to find a length or a volume",[
  "Ruler: put the zero mark, not the worn end, at one end of the object. Read the scale with the eye perpendicular to the scale to stop parallax error.",
  "A metre rule reads to 1 mm. Give the reading to the nearest mm, for example 24.6 cm or 246 mm.",
  {t:"Measuring cylinder, precautions:",sub:["Read the bottom of the meniscus. There is a very small volume of water between the bottom and the top of the meniscus.","Make sure the measuring cylinder is on a horizontal surface.","Read the scale of the measuring cylinder perpendicularly."]},
  "§ Measure from the bottom of the meniscus, with the eye level with the water surface.",
  "1 cm³ = 1 ml. 1000 cm³ = 1 dm³ = 1 litre. 1 m³ = 1 000 000 cm³.",
  "Read the bottom of the meniscus. Reading the top of the meniscus gives a volume that is too large."]),
 P("C2","Describe how to measure a variety of time intervals using clocks and digital timers",[
  "Long intervals, for example minutes to hours: use a clock or a watch.",
  "Short intervals, for example a few seconds: use a stopwatch or a digital timer. A hand-operated stopwatch reads to 0.01 s, but human reaction time is about 0.1 s to 0.3 s.",
  "Very short intervals, for example a falling ball: use light gates connected to a digital timer. This removes reaction time.",
  "Read the whole display. For example 1 min 14.83 s = 74.83 s."]),
 P("C3","Determine an average value for a small distance and for a short interval of time by measuring multiples (including the period of oscillation of a pendulum)",[
  "Measure many at once, then divide. For example measure the thickness of 100 sheets of paper, then divide by 100.",
  {t:"Period of a pendulum:",ol:true,sub:[
   "Pull the bob a small distance to the side and release it.",
   "Use a fiducial point, such as a pin or vertical marker, and start counting from zero when the pendulum passes the vertical.",
   "Start the stopwatch as the bob passes the marker. Count at least 10 complete oscillations.",
   "One complete oscillation is from one side, to the other side, and back to the start position.",
   "Period T = total time ÷ number of oscillations. Repeat and take an average."]},
  "Timing x oscillations instead of one reduces the effect of reaction timing errors: the error is spread over x oscillations, so the percentage error is smaller.",
  "Two measured values are the same if they differ by 10% or less of either value. If they differ by more than 10%, they are different.",
  "Pendulum method: time 20 oscillations and divide by 20 to find the period T. Using 20 oscillations reduces the error caused by reaction time. Measure the bob diameter with two blocks and a ruler, halve it, and add the radius to the string length.",
  "Plot T² against the length. If the points give a straight line through the origin, T² is directly proportional to the length."])
]),
SL("1.1 B","Scalars and vectors",[
 P("S4","Understand that a scalar quantity has magnitude (size) only and that a vector quantity has magnitude and direction",[
  "Scalar: size only, for example 5 m.",
  "Vector: size and direction, for example 5 m to the north. Draw a vector as an arrow. The arrow length shows the size."]),
 P("S5","Know that the following quantities are scalars: distance, speed, time, mass, energy and temperature",[
  "Scalars: distance, speed, time, mass, energy, temperature."]),
 P("S6","Know that the following quantities are vectors: force, weight, velocity, acceleration, momentum, electric field strength and gravitational field strength",[
  "Vectors: force, weight, velocity, acceleration, momentum, electric field strength, gravitational field strength.",
  "A vector has both magnitude and direction. A negative value shows the opposite direction to the positive direction.",
  "Scalars have size only. Do not say a scalar has a direction."]),
 P("S7","Determine, by calculation or graphically, the resultant of two vectors at right angles, limited to forces or velocities only",[
  "Calculation: resultant size {{ R = √(F₁² + F₂²) }}. Direction: {{ tan θ = F₂ ÷ F₁ }}.",
  {t:"Scale drawing:",ol:true,sub:["Choose a scale, for example 1 cm = 1 N.","Draw the two vectors tip to tail at right angles.","Draw the resultant from the start of the first arrow to the tip of the second.","Measure its length and angle, then convert with the scale."]},
  ,
  "Examiners reported that weaker candidates calculated the angle with the vertical instead of the horizontal, and that some drew the resultant incorrectly.",
  "Use the values given in the question, not rounded values, and do not round before the final answer."])
])];

SLIDES["1.2"]=[
SL("1.2 A","Speed, velocity and acceleration",[
 P("C1","Define speed as distance travelled per unit time; recall and use the equation v = s / t",[
  "Speed is distance travelled per unit time. {{ v = s / t }}. Unit m / s.",
  "Unit change: km / h ÷ 3.6 = m / s. km / min × 60 = km / h."]),
 P("C2","Define velocity as speed in a given direction",[
  "Velocity is speed in a given direction. It is a vector.",
  "A car going round a bend at a constant speed has a changing velocity, because its direction changes.",
  "Speed is distance travelled per unit time. Velocity is speed in a given direction. Do not swap the two definitions."]),
 P("C3","Recall and use the equation average speed = total distance travelled / total time taken",[
  "{{ average speed = total distance ÷ total time }}.",
  "Do not average the two speeds."]),
 P("S9","Define acceleration as change in velocity per unit time; recall and use the equation a = Δv / Δt",[
  "Acceleration is change in velocity per unit time. {{ a = Δv / Δt }}. Unit m / s².",
  "Acceleration is the rate of change of velocity, or the change in velocity per second.",
  "To change km / h to m / s, multiply by 1000 for km to m, and divide by 60 × 60 for h to s."]),
 P("S12","Know that a deceleration is a negative acceleration and use this in calculations",[
  "Deceleration is a negative acceleration.",
  "If a question asks for the deceleration, give the size: 5.0 m / s²."])
]),
SL("1.2 B","Distance–time and speed–time graphs",[
 P("C4","Sketch, plot and interpret distance–time and speed–time graphs",[
  "Check the axis label first. A common error is to read a speed–time graph as a distance–time graph.",
  "Distance–time: gradient = speed. Speed–time: gradient = acceleration, area under the line = distance.",
  "On a speed–time graph, a horizontal line at zero speed shows the object is stationary.",
  "A straight line with a negative gradient shows a constant deceleration. Write constant speed or constant deceleration. The word deceleration on its own is not enough."]),
 P("C5","Determine, qualitatively, from given data or the shape of a distance–time graph or speed–time graph when an object is: (a) at rest (b) moving with constant speed (c) accelerating (d) decelerating",[
  {t:"Distance–time graph:",sub:["(a) at rest: horizontal line.","(b) constant speed: straight sloping line.","(c) accelerating: curve that gets steeper.","(d) decelerating: curve that gets less steep."]},
  {t:"Speed–time graph:",sub:["(a) at rest: horizontal line on the time axis, speed = 0.","(b) constant speed: horizontal line above the axis.","(c) accelerating: line going up.","(d) decelerating: line going down."]},
  "§ Describe sections in words, for example speed increasing, then constant speed. Do not give only values."]),
 P("C6","Calculate speed from the gradient of a straight-line section of a distance–time graph",[
  "Gradient = rise ÷ run. Draw a large triangle on the straight section.",
  "The steepest section gives the maximum speed. Do not use v = s / t at one point, which gives the average speed from the start.",
  "Check units."]),
 P("C7","Calculate the area under a speed–time graph to determine the distance travelled for motion with constant speed or constant acceleration",[
  "Rectangle: distance = speed × time. Triangle: distance = ½ × base × height.",
  "Use the time interval, not the time value on the axis.",
  "Split a complex shape into rectangles and triangles, then add.",
  "Area under a speed–time graph = distance travelled. For a rectangle use b × h; for a triangle use ½ × b × h."]),
 P("S10","Determine from given data or the shape of a speed–time graph when an object is moving with: (a) constant acceleration (b) changing acceleration",[
  "(a) Constant acceleration: straight sloping line.",
  "(b) Changing acceleration: curved line. The gradient changes. If the curve gets less steep, the acceleration decreases."]),
 P("S11","Calculate acceleration from the gradient of a speed–time graph",[
  "a = gradient = change in speed ÷ change in time.",
  "A negative gradient gives a negative acceleration, which is a deceleration.",
  "On a curved speed–time graph, draw a tangent at the time of interest. The acceleration is the gradient of that tangent."])
]),
SL("1.2 C","Free fall and terminal velocity",[
 P("C8","State that the acceleration of free fall g for an object near to the surface of the Earth is approximately constant and is approximately 9.8 m / s²",[
  "Near the Earth's surface, g ≈ 9.8 m / s², and it is approximately constant.",
  "With no air resistance, all objects fall with the same acceleration, whatever their mass."]),
 P("S13","Describe the motion of objects falling in a uniform gravitational field with and without air/liquid resistance, including reference to terminal velocity",[
  "No air resistance: acceleration stays at g. The speed–time graph is a straight line with gradient 9.8 m / s².",
  {t:"With air or liquid resistance:",ol:true,sub:[
   "At the start, speed is 0, so drag is 0. Acceleration = g.",
   "As speed increases, drag increases. The resultant force, weight − drag, decreases, so the acceleration decreases.",
   "At terminal velocity, drag = weight. The resultant force is 0, so the object falls at constant speed."]},
  "A parachute opening increases the drag. The object decelerates until it reaches a new, lower terminal velocity."])
])];

SLIDES["1.3"]=[
SL("1.3","Mass and weight",[
 P("C1","State that mass is a measure of the quantity of matter in an object at rest relative to the observer",[
  "§ Mass is a measure of the quantity of matter in an object.",
  "Unit kg. Mass is a scalar. It does not change from place to place.",
  "Do not say mass is a measure of weight."]),
 P("C2","State that weight is a gravitational force on an object that has mass",[
  "§ Weight is a gravitational force on an object. Unit N.",
  "Answers such as weight is the force on an object, or weight is gravity, do not get the mark. Say gravitational force."]),
 P("C3","Define gravitational field strength as force per unit mass; recall and use the equation g = W / m and know that this is equivalent to the acceleration of free fall",[
  "Gravitational field strength is force per unit mass. {{ g = W / m }}, so {{ W = mg }}. Unit N / kg.",
  "On Earth g = 9.8 N / kg. This has the same value as the acceleration of free fall, 9.8 m / s².",
  "Use g = 9.8 N / kg. If you use 10 N / kg, you must say so."]),
 P("C4","Know that weights (and masses) may be compared using a balance",[
  "A beam balance compares two weights. If the weights balance, the masses are also equal, because both are in the same gravitational field.",
  "A top-pan balance measures the force on the pan and shows it as a mass. Set it to zero, or tare it, before use. Put the object at the centre of the pan."]),
 P("S5","Describe, and use the concept of, weight as the effect of a gravitational field on a mass",[
  "Weight is the effect of a gravitational field on a mass. A larger field strength gives a larger weight for the same mass."])
])];

SLIDES["1.4"]=[
SL("1.4","Density",[
 P("C1","Define density as mass per unit volume; recall and use the equation ρ = m / V",[
  "Density is mass per unit volume. {{ ρ = m / V }}. Units kg / m³ or g / cm³.",
  "1 g / cm³ = 1000 kg / m³. Water ≈ 1000 kg / m³. Sea water ≈ 1030 kg / m³. Steel ≈ 7900 kg / m³.",
  "N / m³ is not a unit of density, because N is a unit of force, not mass."]),
 P("C2","Describe how to determine the density of a liquid, of a regularly shaped solid and of an irregularly shaped solid which sinks in a liquid (volume by displacement), including appropriate calculations",[
  {t:"Liquid:",ol:true,sub:["Measure the mass of an empty measuring cylinder.","Add the liquid. Read the volume at the bottom of the meniscus.","Measure the mass again. Mass of liquid = difference.","ρ = m ÷ V."]},
  {t:"Regular solid:",sub:["Measure the mass on a balance.","Measure the lengths with a ruler or calipers. Calculate the volume, for example V = l × w × h."]},
  {t:"Irregular solid that sinks, displacement:",ol:true,sub:["Read the water volume V₁ in a measuring cylinder.","Lower the object in on a thread, so no water splashes out.","Read the new volume V₂. Volume of the object = V₂ − V₁."]},
  "To find the value for one small object, use several.",
  {t:"§ Improvements:",sub:["Use a smaller measuring cylinder, with smaller scale divisions, or a greater number of marbles so the volume change is larger.","Measure the diameter and calculate the volume.","Repeat and calculate a mean."]},
  "Fill a displacement can until it overflows, put the pebble in, and collect the overflow water in a measuring cylinder. The volume of water collected is the volume of the pebble."]),
 P("C3","Determine whether an object floats based on density data",[
  "An object floats if its density is less than the density of the liquid. It sinks if its density is greater.",
  "§ A solid steel cube sinks because steel is denser than sea water.",
  "§ A steel ship floats because it is not solid steel. Its volume includes air, so the average density of the ship is less than the density of the sea water.",
  "Explain floating with density, not with weight or pressure."]),
 P("S4","Determine whether one liquid will float on another liquid based on density data given that the liquids do not mix",[
  "The less dense liquid floats on top of the more dense liquid."])
])];

SLIDES["1.5"]=[
SL("1.5.1 A","Effects of forces: change of shape and springs",[
 P("C1","Know that forces may produce changes in the size and shape of an object",[
  "A force can stretch, compress, bend or twist an object.",
  "A force can also change the speed or direction of an object."]),
 P("C2","Sketch, plot and interpret load–extension graphs for an elastic solid and describe the associated experimental procedures",[
  {t:"Procedure:",ol:true,sub:[
   "Clamp the spring and a vertical metre rule close to it. Measure the original length l₀, not including the loops.",
   "Add a load, for example 1.0 N. Measure the new length l.",
   "Extension x = l − l₀. Repeat for 2.0 N, 4.0 N, 6.0 N, 8.0 N.",
   "Plot load on the y-axis against extension on the x-axis. Start the axes at the origin."]},
  {t:"§ Accurate reading techniques:",sub:["Keep the ruler close to the spring.","Use a set square or pointer to check that the ruler is vertical.","View the reading perpendicularly.","Use a horizontal marker.","Wait for the spring to stop bouncing."]},
  "§ Load and extension are directly proportional only if the best-fit line is straight and passes through the origin. A straight line alone is not enough.",
  "Read the graph for the total load.",
  "Plot the first point at zero load and zero extension. Choose scales of 2, 4, 5 or 10 units per square, not 3 or 7. Plot the points over at least half of the grid.",
  "Show on the graph how you found the gradient."]),
 P("S9","Define the spring constant as force per unit extension; recall and use the equation k = F / x",[
  "Spring constant is force per unit extension. {{ k = F / x }}. Unit N / m or N / cm.",
  "A stiffer spring has a larger k. On a load–extension graph, k = gradient if load is on the y-axis."]),
 P("S10","Define and use the term 'limit of proportionality' for a load–extension graph and identify this point on the graph (an understanding of the elastic limit is not required)",[
  "The limit of proportionality is the point after which load and extension are no longer proportional.",
  "On the graph, it is where the straight line starts to curve.",
  "To show that the limit of proportionality has not been reached, say the gradient stays constant, or the line does not curve.",
  "A statement that F is still proportional to x is not enough unless it is shown from the graph."])
]),
SL("1.5.1 B","Resultant force and motion",[
 P("C3","Determine the resultant of two or more forces acting along the same straight line",[
  "Same direction: add. Opposite directions: subtract, and give the direction of the larger force."]),
 P("C4","Know that an object either remains at rest or continues in a straight line at constant speed unless acted on by a resultant force",[
  "No resultant force: an object at rest stays at rest, and a moving object keeps a constant speed in a straight line.",
  "A resultant force is not needed to keep an object moving at constant speed."]),
 P("C5","State that a resultant force may change the velocity of an object by changing its direction of motion or its speed",[
  "A resultant force changes velocity: it speeds up, slows down or changes the direction of an object."]),
 P("S11","Recall and use the equation F = ma and know that the force and the acceleration are in the same direction",[
  "{{ F = ma }}, where F is the resultant force.",
  "Acceleration is in the same direction as the resultant force.",
  "§ The engine force must be larger than ma because resistive forces, such as water resistance, oppose the motion. The value from F = ma is the resultant force."]),
 P("S12","Describe, qualitatively, motion in a circular path due to a force perpendicular to the motion as: (a) speed increases if force increases, with mass and radius constant (b) radius decreases if force increases, with mass and speed constant (c) an increased mass requires an increased force to keep speed and radius constant",[
  "A force perpendicular to the motion, towards the centre, keeps an object in a circle.",
  "Speed stays constant but velocity changes.",
  "(a) Larger force, same mass and radius: larger speed.",
  "(b) Larger force, same mass and speed: smaller radius.",
  "(c) Larger mass, same speed and radius: a larger force is needed.",
  "The force on a clothes drum is always perpendicular to the motion of the clothes, so it changes direction, not speed."])
]),
SL("1.5.1 C","Friction and drag",[
 P("C6","Describe solid friction as the force between two surfaces that may impede motion and produce heating",[
  "Friction acts between two surfaces in contact. It opposes motion and produces heating, so it transfers energy to the thermal store.",
  "Worn brakes reduce the friction force, and so reduce the decelerating force. The stopping distance then increases. A vague answer such as “friction was less” does not explain the effect."]),
 P("C7","Know that friction (drag) acts on an object moving through a liquid",[
  "Drag acts on objects moving through a liquid, for example a ship in water. Drag increases with speed."]),
 P("C8","Know that friction (drag) acts on an object moving through a gas (e.g. air resistance)",[
  "Air resistance is drag in a gas. It increases with speed and with frontal area. Streamlining reduces it.",
  "A falling parachutist first has an unbalanced downward force, the weight. As speed increases, air resistance increases, so the resultant downward force and the acceleration decrease.",
  "The parachutist reaches constant speed (terminal velocity) when air resistance equals the weight."])
]),
SL("1.5.2","Turning effect of forces",[
 P("C1","Describe the moment of a force as a measure of its turning effect and give everyday examples",[
  "The moment of a force is a measure of its turning effect.",
  "A larger force or a longer distance from the pivot gives a larger turning effect. A force through the pivot has no moment."]),
 P("C2","Define the moment of a force as moment = force × perpendicular distance from the pivot; recall and use this equation",[
  "§ {{ moment = force × perpendicular distance from the pivot }}. Unit N m.",
  "§",
  "Change cm to m first. Do not divide force by distance."]),
 P("C3","Apply the principle of moments to situations with one force each side of the pivot, including balancing of a beam",[
  "Principle of moments: in equilibrium, total clockwise moment = total anticlockwise moment."]),
 P("C4","State that, when there is no resultant force and no resultant moment, an object is in equilibrium",[
  "Equilibrium: no resultant force and no resultant moment.",
  "A body is in equilibrium only when there is no resultant force and no resultant moment. Both conditions must be stated.",
  "A body can have no resultant force and still be turning. Equilibrium needs both no resultant force and no resultant moment."]),
 P("S5","Apply the principle of moments to other situations, including those with more than one force each side of the pivot",[
  "Add all clockwise moments. Add all anticlockwise moments. Set the totals equal.",
  "Include the weight of the beam itself, acting at its centre of gravity, if it is not at the pivot."]),
 P("S6","Describe an experiment to demonstrate that there is no resultant moment on an object in equilibrium",[
  {t:"Method:",ol:true,sub:[
   "Balance a metre rule on a pivot at its centre of gravity, the 50 cm mark.",
   "Hang known weights at different distances on both sides. Move them until the rule balances.",
   "Measure each distance from the pivot.",
   "Calculate the clockwise and anticlockwise moments. They are equal within experimental error.",
   "Repeat with different weights and positions."]}])
]),
SL("1.5.3","Centre of gravity",[
 P("C1","State what is meant by centre of gravity",[
  "The centre of gravity is the point where all the weight of an object seems to act."]),
 P("C2","Describe an experiment to determine the position of the centre of gravity of an irregularly shaped plane lamina",[
  {t:"Method:",ol:true,sub:[
   "Make three small holes near the edge of the lamina.",
   "Hang the lamina from a pin through one hole, so it swings freely. Hang a plumb line from the same pin.",
   "When both stop moving, mark the plumb line on the lamina and draw the line.",
   "Repeat from the other holes. The centre of gravity is where the lines cross.",
   "The third line is a check: three lines meet at one point."]}]),
 P("C3","Describe, qualitatively, the effect of the position of the centre of gravity on the stability of simple objects",[
  "A low centre of gravity and a wide base make an object more stable.",
  "An object topples when the vertical line through its centre of gravity falls outside its base, because the weight then makes a moment that turns it over.",
  "The lower its centre of gravity, the greater the stability of an object."])
])];

SLIDES["1.6"]=[
SL("1.6","Momentum",[
 P("S1","Define momentum as mass × velocity; recall and use the equation p = mv",[
  "Momentum is mass × velocity. {{ p = mv }}. Unit kg m / s. Momentum is a vector."]),
 P("S2","Define impulse as force × time for which force acts; recall and use the equation impulse = FΔt = Δ(mv)",[
  "Impulse is force × time for which the force acts. {{ impulse = FΔt = Δ(mv) }}. Unit N s, the same as kg m / s.",
  {t:"Safety features, such as crumple zones, air bags and helmets, increase the impact time.",sub:["The same change in momentum over a longer time needs a smaller force."]},
  {t:"Impulse is the change in momentum, so it is not the same as momentum.",sub:["Use the equation impulse = F × t = m × Δv.","Impulse equals the change in momentum, or force × time."]},
  {t:"Do not write force in a certain time, or force per unit time. These are ambiguous.",sub:["F × Δt = Δ(mv). For the same momentum change, a longer time gives a smaller force, because F is proportional to 1 ÷ Δt."]}]),
 P("S3","Apply the principle of the conservation of momentum to solve simple problems in one dimension",[
  "Conservation of momentum: in a collision or explosion with no external force, total momentum before = total momentum after.",
  "Choose a positive direction. A velocity in the opposite direction is negative.",
  "Explosion from rest: total momentum after = 0, so the two parts move in opposite directions with equal momentum.",
  "In the balloon example, the air leaves the balloon in one direction, and the balloon moves in the opposite direction. The momentum of the balloon is equal in size to the momentum of the air.",
  "Write the equation for conservation of momentum before you substitute numbers.",
  "Use the mass of each object separately. The sum of the two masses is the combined mass, so subtract the mass of the first object to find the second."]),
 P("S4","Define resultant force as the change in momentum per unit time; recall and use the equation F = Δp / Δt",[
  "Resultant force is the change in momentum per unit time. {{ F = Δp / Δt }}.",
  "This is the definition that the 2026 extended paper used for resultant force. It is not the force needed to keep an object moving.",
  "A longer time of impact gives the same change in momentum with a smaller force. This is why bending the knees reduces the force on a person who lands."])
])];

SLIDES["1.7"]=[
SL("1.7.1","Energy stores and transfers",[
 P("C1","State that energy may be stored as kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic and internal (thermal)",[
  "Energy stores: kinetic, gravitational potential, chemical, elastic or strain, nuclear, electrostatic, internal or thermal.",
  "§ A battery stores chemical energy, not electrical energy."]),
 P("C2","Describe how energy is transferred between stores during events and processes, including examples of transfer by forces (mechanical work done), electrical currents (electrical work done), heating, and by electromagnetic, sound and other waves",[
  "Four transfer ways: by forces, which is mechanical work; by electric currents, which is electrical work; by heating; by waves, such as light, infrared and sound."]),
 P("C3","Know the principle of the conservation of energy and apply this principle to simple examples including the interpretation of simple flow diagrams",[
  "Conservation of energy: energy cannot be created or destroyed. It is only transferred from one store to another.",
  "In a flow diagram, total energy in = useful energy out + wasted energy out.",
  "When an object falls, the loss in gravitational potential energy goes to kinetic energy and to the energy lost to friction. Subtract any energy lost to friction before you find the kinetic energy at the bottom."]),
 P("S4","Recall and use the equation for kinetic energy Ek = ½mv²",[
  "{{ Ek = ½mv² }}. Unit J. Doubling the speed gives 4 times the kinetic energy.",
  "Square the speed, and convert the mass from g to kg. The only acceptable derived unit for joules is N m.",
  "Square the velocity before you use the equation, and give the answer with its unit, J.",
  "The most common errors are forgetting to square the velocity and giving no unit."]),
 P("S5","Recall and use the equation for the change in gravitational potential energy ΔEp = mgΔh",[
  "{{ ΔEp = mgΔh }}.",
  "Falling with no air resistance: mgΔh = ½mv², so v = √(2gΔh). Mass cancels.",
  "Weaker candidates often used v = s ÷ t, without recognising that the velocity was changing. Equate the gravitational potential energy lost with the kinetic energy gained instead."]),
 P("S6","Know the principle of the conservation of energy and apply this principle to complex examples involving multiple stages, including the interpretation of Sankey diagrams",[
  "In a Sankey diagram, the width of each arrow is proportional to the energy. Useful energy goes straight on. Wasted energy bends away.",
  "For a chain of stages, follow the energy through each stage. The total at the end, useful + all wasted, equals the input."])
]),
SL("1.7.2 · 1.7.4","Work and power",[
 P("W1","Understand that mechanical or electrical work done is equal to the energy transferred",[
  "Work done = energy transferred. 1 J of work transfers 1 J of energy."]),
 P("W2","Recall and use the equation for mechanical working W = Fd = ΔE",[
  "§ {{ W = Fd = ΔE }}, where d is the distance moved in the direction of the force. Unit J.",
  "§",
  "Do not divide force by distance. Work is the product of force and distance.",
  "To show that a work value is correct, write the equations in symbols first, for example W = F × s, and F = m × (v − u) ÷ t. Substituting numbers without the equations does not earn full credit.",
  "To find the average stopping force of a vehicle, use W = Fd = ΔEk.",
  "Using F = ma needs the average velocity, not the final velocity, to find the stopping time."]),
 P("P1","Define power as work done per unit time and also as energy transferred per unit time; recall and use the equations (a) P = W / t (b) P = ΔE / t",[
  "Power is work done per unit time, or energy transferred per unit time. Unit W. 1 W = 1 J / s.",
  "(a) {{ P = W / t }}.",
  "(b) {{ P = ΔE / t }}."],{lv:"C",lbl:"1.7.4 Core 1"})
]),
SL("1.7.3","Energy resources",[
 P("C1","Describe how useful energy may be obtained, or electrical power generated, from: (a) fossil fuels (b) biofuels (c) water: waves, tides and hydroelectric dams (d) geothermal resources (e) nuclear fuel (f) light from the Sun (solar cells) (g) infrared and other electromagnetic waves from the Sun to heat water (solar panels) and be the source of wind energy, including references to a boiler, turbine and generator where they are used",[
  {t:"Thermal power station: fossil fuel, biofuel, nuclear fuel, geothermal.",ol:true,sub:["Fuel burns, or nuclear fission or hot rocks give thermal energy.","The boiler heats water to make high-pressure steam.","The steam turns a turbine.","The turbine turns a generator, which produces electricity."]},
  "(a) Fossil fuels: coal, oil, gas. Chemical energy is released by burning.",
  "(b) Biofuels: from plants or animal waste. Chemical energy is released by burning.",
  "(c) Water: waves move a floating generator. Tides fill and empty a barrage and turn turbines. In a hydroelectric dam, water falls from a high reservoir, gravitational potential energy changes to kinetic energy, and turns turbines.",
  "(d) Geothermal: hot rocks underground heat water to steam, which turns a turbine.",
  "(e) Nuclear fuel: fission of uranium nuclei releases energy that boils water.",
  "(f) Solar cells: light changes directly into electricity. No turbine.",
  "(g) Solar panels: infrared from the Sun heats water in pipes. The Sun also heats air unevenly, which makes wind. Wind turns a turbine and generator.",
  "A nuclear power station uses heat from fission to boil water into steam at high pressure. The steam drives a turbine, and the turbine drives a generator. The generator has a coil that moves in a magnetic field."]),
 P("C2","Describe advantages and disadvantages of each method in terms of renewability, availability, reliability, scale and environmental impact",[
  "Renewable: solar, wind, waves, tides, hydroelectric, geothermal, biofuels. Non-renewable: fossil fuels, nuclear fuel.",
  {cards:[
    {h:"Fossil fuels", adv:["Reliable.","Large scale."], dis:["Produce carbon dioxide, which causes global warming.","Produce other pollution."]},
    {h:"Nuclear fuel", adv:["Large scale.","Reliable.","No carbon dioxide."], dis:["Radioactive waste.","Accident risk."]},
    {h:"Solar", adv:["Renewable.","No polluting gases.","No greenhouse gases when generating electricity."], dis:["Not reliable.","Works only when there is sunlight.","No electricity at night.","Output falls in dark or cloudy weather.","Output from one unit is small."]},
    {h:"Wind", adv:["Renewable.","No polluting gases."], dis:["Not reliable. Needs wind.","Output from one unit is small."]},
    {h:"Hydroelectric", adv:["Reliable.","Quick to start."], dis:["Floods land.","Destroys habitats."]},
    {h:"Tides", adv:["Reliable.","Predictable."], dis:["Only on some coasts.","Affects habitats."]},
    {h:"Geothermal", adv:["Reliable."], dis:["Only in some places."]}
  ]},
  "§ Give a specific answer. Environmentally friendly or eco-friendly is too vague. Say, for example, it does not produce greenhouse gases.",
  "Wind and solar energy are renewable. They do not burn fossil fuels, and so they produce no greenhouse gases when they generate electricity."]),
 P("C3","Understand, qualitatively, the concept of efficiency of energy transfer",[
  "Efficiency shows how much of the input energy becomes useful output energy. No device is 100% efficient, because some energy is wasted, usually as thermal energy to the surroundings."]),
 P("S4","Know that radiation from the Sun is the main source of energy for all our energy resources except geothermal, nuclear and tidal",[
  "Fossil fuels and biofuels came from plants, which used sunlight. Wind and waves come from uneven heating by the Sun. Hydroelectric water was lifted by evaporation, which the Sun drives.",
  "Exceptions: geothermal, from radioactive decay in the Earth; nuclear; tidal, from the gravity of the Moon and Sun."]),
 P("S5","Know that energy is released by nuclear fusion in the Sun",[
  "In the Sun, hydrogen nuclei fuse to make helium nuclei. This releases energy."]),
 P("S6","Know that research is being carried out to investigate how energy released by nuclear fusion can be used to produce electrical energy on a large scale",[
  "Fusion power stations are still in research. Fusion needs very high temperatures and pressures to join nuclei."]),
 P("S7","Define efficiency as: (a) (%) efficiency = (useful energy output) / (total energy input) (× 100%) (b) (%) efficiency = (useful power output) / (total power input) (× 100%); recall and use these equations",[
  "{{ efficiency = useful energy output ÷ total energy input × 100% }}.",
  "{{ efficiency = useful power output ÷ total power input × 100% }}."])
])];

SLIDES["1.8"]=[
SL("1.8","Pressure",[
 P("C1","Define pressure as force per unit area; recall and use the equation p = F / A",[
  "Pressure is force per unit area. {{ p = F / A }}. Unit Pa. 1 Pa = 1 N / m².",
  "§ Use the force, the weight, not the mass.",
  "Read the data carefully: the area may be the total area of all feet, not one foot."]),
 P("C2","Describe how pressure varies with force and area in the context of everyday examples",[
  "Larger area gives smaller pressure: snowshoes, wide tyres on tractors, wide feet of a heavy animal on ice.",
  "Smaller area gives larger pressure: sharp knife, drawing pin, stiletto heels.",
  "Ratio reasoning: if mass is 7 times larger and area is 56 times larger, the pressure is 7 ÷ 56 = 0.125 times as large.",
  "A person lying flat on thin ice spreads their weight over a larger area, so the pressure on the ice is less. Pressure is inversely proportional to area when the force is constant. Explain this with p = F / A.",
  "A reason based on friction or a lower centre of gravity does not answer a pressure question."]),
 P("C3","Describe, qualitatively, how the pressure beneath the surface of a liquid changes with depth and density of the liquid",[
  "Pressure in a liquid increases with depth and with the density of the liquid.",
  "Pressure at one depth acts equally in all directions. This is why a dam is thicker at the bottom.",
  "Pressure at 20 m in sea water is greater than at 10 m in sea water, and greater than at 20 m in fresh water. Greater depth and greater density both increase the pressure."]),
 P("S4","Recall and use the equation for the change in pressure beneath the surface of a liquid Δp = ρgΔh",[
  "{{ Δp = ρgΔh }}.",
  "Δp is the change from the surface. Do not add or subtract atmospheric pressure unless the question asks for total pressure.",
  "Do not mix up Δp, pressure, and ρ, density. Do not leave out g.",
  
  "Total pressure at a depth = atmospheric pressure + ρ × g × h. When a total pressure is given, subtract the atmospheric pressure before you find the depth. Many errors come from leaving out the atmospheric pressure."])
])];
/* this slide joins two syllabus parts, so label its blocks in full */
SLIDES["1.7"][1].blocks.forEach(b=>{if(b.id==="W1")b.lbl="1.7.2 Core 1";if(b.id==="W2")b.lbl="1.7.2 Core 2";});

/* data/ch2.js */
SLIDES["2.1"]=[
SL("2.1.1","States of matter",[
 P("C1","Know the distinguishing properties of solids, liquids and gases",[
  "Solid: fixed shape, fixed volume, cannot flow, very hard to compress, usually the highest density.",
  "Liquid: fixed volume, no fixed shape, takes the shape of the container, able to flow, very hard to compress.",
  "Gas: no fixed shape, no fixed volume, fills the container, able to flow, easily compressed, lowest density."]),
 P("C2","Know the terms for the changes in state between solids, liquids and gases (gas to solid and solid to gas transfers are not required)",[
  "Solid to liquid: melting. Liquid to solid: solidification or freezing.",
  "Liquid to gas: boiling or evaporation. Gas to liquid: condensation."])
]),
SL("2.1.2","Particle model",[
 P("C1","Describe the particle structure of solids, liquids and gases in terms of the arrangement, separation and motion of the particles and represent these states using simple particle diagrams",[
  "§ Solid: regular arrangement, particles close together or tightly packed, particles vibrate about fixed positions.",
  "Liquid: irregular arrangement, particles close together and touching, particles move around each other.",
  "§ Gas: random or irregular arrangement, particles far apart, large separation, particles move rapidly in random directions.",
  {t:"Diagrams:",sub:["Solid: a regular grid of touching circles.","Liquid: touching circles with gaps and no pattern.","Gas: a few circles far apart."]},
  {t:"Use the three words in the question: arrangement, separation, motion.",sub:["Moves freely is too vague.","Separation is the distance between particles. Arrangement is the pattern."]}]),
 P("C2","Describe the relationship between the motion of particles and temperature, including the idea that there is a lowest possible temperature (−273 °C), known as absolute zero, where the particles have least kinetic energy",[
  "Higher temperature means the particles move faster, so they have a larger average kinetic energy.",
  "Absolute zero, −273 °C or 0 K, is the lowest possible temperature. Particles have the least kinetic energy there.",
  "A common incorrect answer is −433 K. Absolute zero is −273 °C, which is 0 K. Give the answer to 3 significant figures."]),
 P("C3","Describe the pressure and the changes in pressure of a gas in terms of the motion of its particles and their collisions with a surface",[
  {t:"Gas particles move randomly and collide with the walls of the container. Each collision exerts a force on the wall, which makes the pressure.",sub:["More frequent collisions, or harder collisions, give a larger pressure."]},
  {t:"As a gas cools, the particles lose kinetic energy and move more slowly. Say all three points:",sub:["Collisions with the walls are less frequent.","Each collision produces a smaller change in momentum.","So the force and the pressure both decrease."]},
  {t:"Gas pressure in a tyre rises when the car moves.",sub:["Friction heats the tyre, so the air particles gain kinetic energy.","They hit the tyre walls harder and more often, so the pressure increases."]}]),
 P("C4","Know that the random motion of microscopic particles in a suspension is evidence for the kinetic particle model of matter",[
  "Brownian motion: smoke particles in air, or pollen grains in water, move in a random, zigzag path. This is evidence that the air or water particles move."]),
 P("C5","Describe and explain this motion (sometimes known as Brownian motion) in terms of random collisions between the microscopic particles in a suspension and the particles of the gas or liquid",[
  "§ The motion of the pollen grain is random.",
  "§ Water particles move randomly and collide with, or bombard, the pollen grain.",
  "At any moment, more collisions on one side give an unbalanced force, so the grain moves. The direction keeps changing.",
  "Do not confuse this with convection currents. Brownian motion is random, not a flow."]),
 P("S6","Know that the forces and distances between particles (atoms, molecules, ions and electrons) and the motion of the particles affects the properties of solids, liquids and gases",[
  "Solid: strong forces and small distances, so particles keep fixed positions: fixed shape.",
  "Liquid: forces still strong enough to keep particles close: fixed volume. Particles can slide past each other: flows.",
  "Gas: very weak forces and large distances: no fixed shape or volume, easily compressed."]),
 P("S7","Describe the pressure and the changes in pressure of a gas in terms of the forces exerted by particles colliding with surfaces, creating a force per unit area",[
  "Each collision changes the momentum of a particle, so the wall exerts a force on it and it exerts an equal force on the wall.",
  "Pressure = total force of the collisions ÷ area of the wall."]),
 P("S8","Know that microscopic particles may be moved by collisions with light fast-moving molecules and correctly use the terms atoms or molecules as distinct from microscopic particles",[
  "The microscopic particles, such as smoke or pollen, are large and visible in a microscope. The air or water molecules are very small, light and fast-moving, and are invisible.",
  "Say molecules hit the smoke particles. Do not say smoke molecules."])
]),
SL("2.1.3","Gases and the absolute scale of temperature",[
 P("C1","Describe qualitatively, in terms of particles, the effect on the pressure of a fixed mass of gas of: (a) a change of temperature at constant volume (b) a change of volume at constant temperature",[
  "(a) Temperature increases at constant volume: particles move faster, so they hit the walls more often and with more force. Pressure increases.",
  "(b) Volume decreases at constant temperature: particles have less space, so they hit the walls more often. Pressure increases.",
  {t:"§ A balloon gets smaller when cold:",sub:["Gas particles move slower, they have less kinetic energy.","Collisions with the wall happen at a lower rate.","Particles collide with less force.","So the pressure inside is less, and the separation of particles decreases."]},
  "Link the speed change to both the rate of collisions and the force of each collision.",
  "A gas in a sealed bottle heated to a higher temperature: the particles gain kinetic energy and collide more often and more strongly, so the pressure increases. If the bottle is not sealed, gas escapes until the pressure inside equals atmospheric pressure."]),
 P("C2","Convert temperatures between kelvin and degrees Celsius; recall and use the equation T (in K) = θ (in °C) + 273",[
  "{{ T (K) = θ (°C) + 273 }}.",
  "There are no negative kelvin temperatures.",
  {t:"Absolute zero is the lowest possible temperature, at which particles have the least kinetic energy. Its value is −273 °C.",sub:["Do not confuse it with 0 °C or with 273 °C."]},
  "Absolute zero is the temperature at which particles have the least kinetic energy, not the least gravitational potential energy."]),
 P("S3","Recall and use the equation pV = constant for a fixed mass of gas at constant temperature, including a graphical representation of this relationship",[
  "{{ p₁V₁ = p₂V₂ }} for a fixed mass of gas at constant temperature.",
  {t:"Graph of p against V: a curve. Pressure decreases as volume increases, but it is not a straight line.",sub:["Graph of p against 1 / V: a straight line through the origin."]},
  "Do not subtract atmospheric pressure. Give the answer to 2 significant figures, 0.39 not 0.4.",
  "Write pV = constant, or p1V1 = p2V2, before you substitute.",
  "Pair each pressure with the correct volume. Weaker answers mix up which pressure goes with which volume."])
])];

SLIDES["2.2"]=[
SL("2.2.1","Thermal expansion of solids, liquids and gases",[
 P("C1","Describe, qualitatively, the thermal expansion of solids, liquids and gases at constant pressure",[
  "Most materials expand when heated and contract when cooled.",
  "For the same temperature rise: gases expand most, liquids less, solids least."]),
 P("C2","Describe some of the everyday applications and consequences of thermal expansion",[
  "Applications: liquid-in-glass thermometers, bimetallic strips in thermostats, fitting a metal ring by heating it, rivets.",
  "Consequences: gaps in railway tracks and bridges, sagging power cables in summer, cracking of glass when hot water goes in suddenly."]),
 P("S3","Explain, in terms of the motion and arrangement of particles, the relative order of magnitudes of the expansion of solids, liquids and gases as their temperatures rise",[
  "Heating gives particles more kinetic energy, so they move or vibrate more and their average separation increases.",
  "Solids: strong forces hold particles in place, so expansion is small.",
  "Liquids: weaker forces, so expansion is larger.",
  "Gases: almost no forces between particles, so expansion is very large."])
]),
SL("2.2.2","Specific heat capacity",[
 P("C1","Know that a rise in the temperature of an object increases its internal energy",[
  "Internal energy is the total energy of the particles. A temperature rise increases the internal energy."]),
 P("S2","Describe an increase in temperature of an object in terms of an increase in the average kinetic energies of all of the particles in the object",[
  "§ A higher temperature means a higher average kinetic energy of the particles.",
  "Say average kinetic energy of the particles, not only kinetic energy."]),
 P("S3","Define specific heat capacity as the energy required per unit mass per unit temperature increase; recall and use the equation c = ΔE / (mΔθ)",[
  {t:"Specific heat capacity is the energy needed per unit mass per unit temperature increase. {{ c = ΔE ÷ (mΔθ) }}. Unit J / (kg °C).",sub:["Water: c ≈ 4200 J / (kg °C).","From a graph of internal energy against temperature for 1.0 kg, find c from the gradient, then scale by the mass."]},
  {t:"Use θ or T for temperature, and t for time.",sub:["A rise of 1 °C is a temperature change. A rise to 1 °C is wrong.","In ΔE = mcΔθ, Δθ is a temperature change, not a time change."]}]),
 P("S4","Describe experiments to measure the specific heat capacity of a solid and a liquid",[
  {t:"Solid, for example an aluminium block:",ol:true,sub:["Measure the mass m. Put an electric heater and a thermometer into holes in the block. Insulate the block.","Record the start temperature.","Switch on the heater for a measured time t. Record V and I, or use a joulemeter.","Record the highest temperature. Δθ = final − start.","ΔE = IVt. c = ΔE ÷ (mΔθ)."]},
  "Liquid: same method with a known mass of liquid in an insulated beaker. Stir the liquid so the temperature is even.",
  "The value is usually too high, because some energy goes to the surroundings. Insulation and a lid reduce this."])
]),
SL("2.2.3","Melting, boiling and evaporation",[
 P("C1","Describe melting and boiling in terms of energy input without a change in temperature",[
  "During melting and boiling, energy goes in but the temperature stays constant. The energy breaks the bonds or forces between particles.",
  "On a heating graph, the flat sections show changes of state. The substance has just become completely liquid at the end of the first flat section, not the start.",
  "Energy input does not always increase temperature."]),
 P("C2","Know the melting and boiling temperatures for water at standard atmospheric pressure",[
  "Water melts at 0 °C and boils at 100 °C at standard atmospheric pressure.",
  "Absolute zero is the lowest possible temperature, 0 K, which is −273 °C."]),
 P("C3","Describe condensation and solidification in terms of particles",[
  "Condensation: gas particles slow down, move closer and attract to form a liquid. Energy is released.",
  "Solidification: liquid particles slow down and settle into fixed positions in a regular pattern. Energy is released.",
  "Water vapour in a tumble dryer condenses back to liquid in the condenser, so the air leaving the dryer is drier."]),
 P("C4","Describe evaporation in terms of the escape of more-energetic particles from the surface of a liquid",[
  "Evaporation: the more-energetic particles escape from the surface of the liquid. It happens at any temperature.",
  "The more-energetic particles escape from the surface. The remaining particles have a lower average kinetic energy, so the liquid is cooler.",
  "Clothes dry by evaporation, not condensation or convection."]),
 P("C5","Know that evaporation causes cooling of a liquid",[
  "The most energetic particles leave, so the average kinetic energy of the remaining particles decreases. The temperature of the liquid decreases."]),
 P("S6","Describe the differences between boiling and evaporation",[
  "Boiling: happens at one temperature, the boiling point. Happens throughout the liquid, with bubbles. Needs a continuous energy supply.",
  "Evaporation: happens at any temperature. Happens only at the surface. No bubbles."]),
 P("S7","Describe how temperature, surface area and air movement over a surface affect evaporation",[
  "Higher temperature: more particles have enough energy to escape. Faster evaporation.",
  "Larger surface area: more particles are at the surface. Faster evaporation.",
  "Air movement: carries escaped particles away, so fewer return. Faster evaporation."]),
 P("S8","Explain the cooling of an object in contact with an evaporating liquid",[
  "The evaporating liquid cools, because the more-energetic particles escape. Thermal energy then flows from the object to the colder liquid, so the object cools."])
])];

SLIDES["2.3"]=[
SL("2.3.1","Conduction",[
 P("C1","Describe experiments to demonstrate the properties of good thermal conductors and bad thermal conductors (thermal insulators)",[
  {t:"Rods experiment:",ol:true,sub:["Fix small wax drops or pins with wax along rods of the same size made of different materials, such as copper, steel, glass and wood.","Heat one end of each rod equally, for example in the same flame or hot water.","Time how long it takes each drop to melt or pin to fall.","The pins fall first on the best conductor."]},
  "Metals, such as copper, are good conductors. Non-metals, such as plastic, rubber, wood, glass and air, are bad conductors or insulators.",
  "Thermal energy moves through the copper pipe by conduction, from the hot surface to the water."]),
 P("S2","Describe thermal conduction in all solids in terms of atomic or molecular lattice vibrations and also in terms of the movement of free (delocalised) electrons in metallic conductors",[
  "All solids: particles at the hot end vibrate more. They pass the vibrations to neighbouring particles through the lattice.",
  "Metals also have free, delocalised electrons. These gain kinetic energy at the hot end, move quickly through the metal and transfer energy when they collide with particles. This makes metals much better conductors."]),
 P("S3","Describe, in terms of particles, why thermal conduction is bad in gases and most liquids",[
  "In gases, particles are far apart, so collisions that pass on energy are less frequent.",
  "In most liquids, particles are not in a fixed lattice and there are no free electrons, so energy passes slowly."]),
 P("S4","Know that there are many solids that conduct thermal energy better than thermal insulators but do so less well than good thermal conductors",[
  "Examples: glass, concrete and stone are between good conductors, such as copper, and insulators, such as foam."])
]),
SL("2.3.2","Convection",[
 P("C1","Know that convection is an important method of thermal energy transfer in liquids and gases",[
  "Convection happens in fluids, which are liquids and gases. It cannot happen in solids because particles cannot flow."]),
 P("C2","Explain convection in liquids and gases in terms of density changes and describe experiments to illustrate convection",[
  {t:"How it works:",ol:true,sub:["The fluid near the heat source is heated. Particles move faster and spread out.","The heated fluid expands, so its density decreases. It rises.","Cooler, denser fluid sinks to take its place.","This makes a convection current."]},
  "Experiment, liquid: drop a potassium manganate(VII) crystal at the bottom edge of a beaker of water. Heat below it. Purple streams rise above the heat, move across and sink at the other side.",
  "Experiment, gas: hold smoke from a smouldering straw near a candle or a box with a chimney. The smoke shows the air flow.",
  "In a water tank, heated water expands and becomes less dense, so it rises. The hot water is at the top of the tank."])
]),
SL("2.3.3","Radiation",[
 P("C1","Know that thermal radiation is infrared radiation and that all objects emit this radiation",[
  "Thermal radiation is infrared radiation, an electromagnetic wave. All objects emit it. Hotter objects emit more.",
  "A black surface is the best absorber of infrared. The absorbed radiation increases the thermal energy of the surface. Heat from the Sun reaches the Earth as infrared radiation through space."]),
 P("C2","Know that thermal energy transfer by thermal radiation does not require a medium",[
  "Radiation does not need a medium. It can travel through a vacuum, for example from the Sun to the Earth.",
  "§ An outdoor heater warms people by radiation, not by convection or conduction."]),
 P("C3","Describe the effect of surface colour (black or white) and texture (dull or shiny) on the emission, absorption and reflection of infrared radiation",[
  "Dull black surfaces: good emitters and good absorbers, poor reflectors.",
  {t:"Shiny white or silver surfaces: poor emitters and poor absorbers, good reflectors.",sub:["§ A white cloth on a table lowers its temperature because white is a good reflector, or a poor absorber, of radiation. Say how well, not only that white reflects."]},
  {t:"A black outside surface radiates heat away faster, so it does not keep a hot drink warm for longer.",sub:["A shiny or white surface reflects more and emits less, so it keeps the coffee warmer.","When a question asks why a surface keeps heat in, say that a shiny surface reflects radiation."]},
  "Do not answer with emission, absorption or conduction if the question is about reflection."]),
 P("S4","Know that for an object to be at a constant temperature it needs to transfer energy away from the object at the same rate that it receives energy",[
  "Constant temperature: rate of energy absorbed = rate of energy emitted."]),
 P("S5","Know what happens to an object if the rate at which it receives energy is less or more than the rate at which it transfers energy away from the object",[
  "Receives energy faster than it transfers it away: temperature rises.",
  "Receives energy slower than it transfers it away: temperature falls.",
  "§ The heater warms the table: thermal energy is absorbed by the table faster than it is emitted. Use the words absorbed and emitted, not increased or transferred."]),
 P("S6","Know how the temperature of the Earth is affected by factors controlling the balance between incoming radiation and radiation emitted from the Earth's surface",[
  "The Earth absorbs radiation from the Sun and emits infrared radiation into space.",
  "Greenhouse gases, such as carbon dioxide and methane, absorb some of the emitted infrared and re-emit it, some back to the surface. More greenhouse gas means less energy escapes, so the average temperature increases.",
  "Cloud cover, ice and snow, which reflect sunlight, also change the balance."]),
 P("S7","Describe experiments to distinguish between good and bad emitters of infrared radiation",[
  {t:"Leslie cube:",ol:true,sub:["Fill a metal cube with hot water. The sides are dull black, shiny black, dull white and shiny silver.","Place an infrared detector or thermometer the same distance from each side.","Compare readings. The dull black side gives the highest reading, so it is the best emitter."]},
  "Alternative: two identical cans, one dull black and one shiny, filled with equal volumes of hot water at the same start temperature. The black can cools faster."]),
 P("S8","Describe experiments to distinguish between good and bad absorbers of infrared radiation",[
  {t:"Method:",ol:true,sub:["Place two identical metal plates, one dull black and one shiny, at equal distances from a radiant heater.","Fix a drop of wax or a thermometer on the back of each.","The wax on the black plate melts first, so black is the better absorber."]}]),
 P("S9","Describe how the rate of emission of radiation depends on the surface temperature and surface area of an object",[
  "Higher surface temperature: higher rate of emission.",
  "Larger surface area: higher rate of emission. Car radiators and cooling fins use a large surface area."])
]),
SL("2.3.4","Consequences of thermal energy transfer",[
 P("C1","Explain some of the basic everyday applications and consequences of conduction, convection and radiation, including: (a) heating objects such as kitchen pans (b) heating a room by convection",[
  "(a) Kitchen pan: metal base conducts thermal energy from the stove to the food. The handle is plastic or wood, an insulator.",
  "In a pan of water on a stove, heat passes through the metal pan by conduction only. The water is then heated by convection.",
  "(b) A heater warms the air next to it. This air expands, becomes less dense and rises. Cooler air sinks and flows to the heater. A convection current heats the whole room. Heaters are put low, air conditioners high.",
  "Other examples: double glazing traps air, an insulator. Loft insulation traps air to stop convection. A vacuum flask reduces conduction, convection and radiation.",
  "Read a thermometer at eye level, perpendicular to the scale. Stir the water before each reading, and keep the bulb away from the walls of the beaker.",
  {t:"Cooling experiment: remove the lid to cool faster, or use a wider surface.",sub:["A thinner lid, a black beaker, stirring and a smaller volume of water also change the rate, but check the question before you suggest a change.","Take readings until the temperature stops falling, so that the reading shows the full cooling. Record the start at 0 s. Do not start at 30 s."]}]),
 P("S2","Explain some of the complex applications and consequences of conduction, convection and radiation where more than one type of thermal energy transfer is significant, including: (a) a fire burning wood or coal (b) a radiator in a car",[
  "(a) Fire: radiation warms people near it. Convection carries hot air and smoke up. Conduction heats a metal kettle on the fire and the ground below.",
  "A person keeping warm by a wood fire with a kettle boiling on it: conduction, convection and radiation all happen.",
  "(b) Car radiator: hot coolant from the engine flows through thin metal tubes and fins. Conduction through the metal, convection by air flowing through, and a little radiation. The large surface area increases the rate of transfer.",
  "Double glazing with a narrow air gap reduces heat loss by conduction and convection. It does not reduce heat loss by radiation, which passes through glass.",
  "Heat also leaves a room through walls, windows, doors, the floor and the ceiling, into the furniture and the outside air. Heat loss to the surroundings is not the same as the heater being less than 100 % efficient."])
])];

/* ---- practical: plan the cooling experiment (P5 and P6 Q4, m26) is attached in the question bank ---- */

/* data/ch3.js */
SLIDES["3.1"]=[
SL("3.1 A","Wave basics: features, speed and types",[
 P("C1","Know that waves transfer energy without transferring matter",[
  "Waves transfer energy without transferring matter. The particles vibrate about fixed positions and stay in place."]),
 P("C2","Describe what is meant by wave motion as illustrated by vibrations in ropes and springs, and by experiments using water waves",[
  "Rope: move one end up and down. The wave moves along, each part of the rope moves only up and down.",
  "Slinky spring: push and pull one end. Compressions and rarefactions move along.",
  "Water: a floating cork bobs up and down as waves pass, but does not move along with the wave."]),
 P("C3","Describe the features of a wave in terms of wavefront, wavelength, frequency, crest (peak), trough, amplitude and wave speed",[
  {t:"Features of a wave:",sub:[
    "Wavefront: a line joining points on the same crest.",
    "Wavelength λ: distance between two neighbouring crests, or one full cycle. Unit m.",
    "Frequency f: number of waves passing a point per second. Unit Hz.",
    "Crest or peak: highest point. Trough: lowest point.",
    "Amplitude: maximum displacement from the rest position, measured from the centre line to a crest. It is not crest to trough.",
    "Wave speed v: distance moved by a wavefront per second.",
    "§ From a displacement–distance graph with peaks at +10 cm and a full cycle every 0.40 m: amplitude = 10 cm, wavelength = 40 cm."]}]),
 P("C4","Recall and use the equation for wave speed v = fλ",[
  "{{ v = fλ }}. Rearranged: {{ λ = v / f }} and {{ f = v / λ }}.",
  {t:"Working:",sub:[
    "Divide the powers of ten carefully: 10⁸ ÷ 10²⁰ = 10⁻¹².",
    "Write the equation as v = f × λ. A common error is to write λ = f × v, so check the rearrangement carefully.",
    {t:"Check the unit prefixes.",sub:["Use the speed of light, not the speed of sound, for electromagnetic waves.","Speed of light in a vacuum is 3.0 × 10⁸ m / s."]}]}]),
 P("C5","Know that for a transverse wave, the direction of vibration is at right angles to the direction of propagation and understand that electromagnetic radiation, water waves and seismic S-waves (secondary) can be modelled as transverse",[
  "Transverse: vibration at right angles to the direction the wave travels."]),
 P("C6","Know that for a longitudinal wave, the direction of vibration is parallel to the direction of propagation and understand that sound waves and seismic P-waves (primary) can be modelled as longitudinal",[
  "Longitudinal: vibration parallel to the direction the wave travels.",
  "P-waves (seismic) are longitudinal, and S-waves are transverse. Both are types of wave that carry energy through the Earth. Name the type correctly; do not name the same type twice."])
]),
SL("3.1 B","Reflection, refraction and diffraction",[
 P("C7","Describe how waves can undergo: (a) reflection at a plane surface (b) refraction due to a change of speed (c) diffraction through a narrow gap",[
  {t:"(a) Reflection: the wave bounces off a surface. Angle of incidence = angle of reflection.",sub:["Speed, wavelength and frequency do not change."]},
  "(b) Refraction: the wave changes speed when it enters a new medium, so its wavelength changes and it may change direction. Frequency does not change.",
  "(c) Diffraction: the wave spreads out as it passes through a gap or past an edge. Wavelength does not change."]),
 P("C8","Describe the use of a ripple tank to show: (a) reflection at a plane surface (b) refraction due to a change in speed caused by a change in depth (c) diffraction due to a gap (d) diffraction due to an edge",[
  {t:"Ripple tank: a vibrating bar makes straight water waves. A lamp above projects the wavefronts onto a screen below.",sub:[
    "(a) Put a straight barrier at an angle. The reflected wavefronts leave at the same angle.",
    {t:"(b) Put a glass sheet in the tank to make shallow water.",sub:["Waves slow down in shallow water, so wavefronts get closer together and change direction."]},
    "(c) Put two barriers with a gap. Waves spread out after the gap.",
    "(d) Put one barrier. Waves curve round the edge into the shadow region."]}]),
 P("S9","Describe how wavelength and gap size affects diffraction through a gap",[
  {t:"Gap size and wavelength:",sub:[
    "Most diffraction when the gap is about the same size as the wavelength.",
    "Gap much larger than the wavelength: very little spreading.",
    "Longer wavelength, same gap: more diffraction.",
    "Where the gap is much wider than the wavelength, there is little diffraction. The crests stay straight, with only short curved ends at the gap.",
    "Draw the crests straight, not as shallow curves that touch the barrier above and below the gap."]}]),
 P("S10","Describe how wavelength affects diffraction at an edge",[
  "Longer wavelength: more diffraction at an edge, the wave bends further into the shadow.",
  "This is why long-wave radio can be received behind hills."])
])];

SLIDES["3.2"]=[
SL("3.2.1","Reflection of light",[
 P("C1","Define and use the terms normal, angle of incidence and angle of reflection",[
  {t:"§ Normal: a line at 90° to the surface at the point where the ray hits it. Usually drawn dashed.",sub:["Angle of incidence: between the incident ray and the normal.","Angle of reflection: between the reflected ray and the normal."]},
  "Measure angles from the normal, not from the mirror. If the ray makes 50° with the mirror, the angle of incidence is 40°."]),
 P("C2","Describe the formation of an optical image by a plane mirror and give its characteristics, i.e. same size, same distance from mirror, virtual",[
  "The image in a plane mirror is the same size, upright, the same distance behind the mirror as the object is in front, laterally inverted and virtual.",
  "Virtual: the light rays do not really pass through the image, so it cannot be put on a screen."]),
 P("C3","State that for reflection, the angle of incidence is equal to the angle of reflection; recall and use this relationship",[
  "{{ angle of incidence = angle of reflection }}.",
  "The law of reflection is: angle of incidence = angle of reflection. Both angles are measured from the normal.",
  "Use a ruler and a sharp pencil to draw the normal and the rays. Measure angles from the normal, not from the surface."]),
 P("S4","Use simple constructions, measurements and calculations for reflection by plane mirrors",[
  {t:"Find an image by construction:",ol:true,sub:["Draw a normal from the object to the mirror and continue it behind.","Mark the image the same distance behind the mirror.","Draw the reflected ray from the image position, through the mirror, to the eye. Make the part behind the mirror dashed."]}])
]),
SL("3.2.2","Refraction of light",[
 P("C1","Define and use the terms normal, angle of incidence and angle of refraction",[
  "Angle of refraction: the angle between the refracted ray and the normal."]),
 P("C2","Describe an experiment to show refraction of light by transparent blocks of different shapes",[
  {t:"Method:",ol:true,sub:["Put a rectangular glass block on paper and draw its outline.","Shine a narrow ray from a ray box at the block. Mark the incident and emerging rays with crosses.","Remove the block. Join the points to draw the ray inside the block.","Draw normals. Measure angles of incidence and refraction with a protractor.","Repeat for several angles and for semicircular and triangular blocks."]},
  "Measure the angle of incidence to the normal, not to the surface. Keep the pins vertical, view the bases of the pins, and draw thin lines.",
  "Use pins at least 5 cm apart, so the ray direction is accurate. Measure the angle of incidence to the normal as 20° ± 2°. Calculate the angle at the second surface rather than measuring it, because α + β should equal 90°."]),
 P("C3","Describe the passage of light through a transparent material (limited to the boundaries between two mediums only)",[
  {t:"Direction of bending:",sub:["Air into glass: light slows down, bends towards the normal.","Glass into air: light speeds up, bends away from the normal.","Along the normal, angle 0°: no change of direction, only change of speed."]},
  "§ If light is slower in the medium than in air, the ray refracts towards the normal. State the direction, not only that it refracts."]),
 P("C4","State the meaning of critical angle",[
  "The critical angle is the angle of incidence in the denser medium for which the angle of refraction is 90°."]),
 P("C5","Describe internal reflection and total internal reflection using both experimental and everyday examples",[
  "Total internal reflection happens when light goes from a denser to a less dense medium, such as glass to air, and the angle of incidence is greater than the critical angle. All light reflects back.",
  "Experiment: shine a ray into the curved side of a semicircular block towards the centre. Increase the angle. Above the critical angle, the ray reflects totally."]),
 P("S6","Define refractive index, n, as the ratio of the speeds of a wave in two different regions",[
  "{{ n = speed of light in air or vacuum ÷ speed of light in the medium }}. n has no unit and is greater than 1.",
  "Because frequency does not change, n also equals wavelength in air ÷ wavelength in the medium."]),
 P("S7","Recall and use the equation n = sin i / sin r",[
  "{{ n = sin i ÷ sin r }}."]),
 P("S8","Recall and use the equation n = 1 / sin c",[
  "{{ n = 1 ÷ sin c }}."]),
 P("S9","Describe the use of optical fibres, particularly in telecommunications",[
  "Light or infrared enters a thin glass fibre and hits the wall at an angle greater than the critical angle. It totally internally reflects along the fibre, even round bends.",
  "Telecommunications: fibres carry large amounts of data fast, with little loss and no electrical interference. Also used in endoscopes in medicine."])
]),
SL("3.2.3","Thin lenses",[
 P("C1","Describe the action of thin converging and thin diverging lenses on a parallel beam of light",[
  {t:"Converging lens, thicker in the middle: refracts parallel rays so they meet at the principal focus.",sub:["Rays parallel to the principal axis meet (converge) after passing through the lens, due to refraction."]},
  "Diverging lens, thinner in the middle: refracts parallel rays so they spread out, as if from a focus on the same side as the light enters.",
  "Lenses work by refraction, not reflection, diffraction or dispersion."]),
 P("C2","Define and use the terms focal length, principal axis and principal focus (focal point)",[
  {t:"Terms:",sub:[
    "§ Principal axis: the line through the centre of the lens at 90° to it.",
    "Principal focus: the point where rays parallel to the principal axis meet after a converging lens.",
    "Focal length f: distance from the centre of the lens to the principal focus.",
    "The principal axis is the line through the centre of the lens, labelled as the axis of the lens. A ray from the top of the object through the centre of the lens is not deviated."]},
  {t:"Focal length from object distance u and image distance v: 1 ÷ f = 1 ÷ u + 1 ÷ v.",sub:["Repeat with each filter colour, record u, v and f in a table.","Compare f for each colour. A bar chart of f against colour shows the effect."]}]),
 P("C3","Draw and use ray diagrams for the formation of a real image by a converging lens",[
  {t:"Two rays from the top of the object:",sub:["A ray parallel to the principal axis refracts through the principal focus F on the other side.","A ray through the centre of the lens goes straight on.","Where they meet is the top of the image."]},
  "§ To find the focal length from a drawing: draw the ray parallel to the axis from the object tip to the lens, then from the lens to the image tip. It crosses the axis at F. Measure from the centre of the lens to F.",
  "Object at 2F: image at 2F on the other side, real, inverted, same size. So focal length = half the object distance."]),
 P("C4","Describe the characteristics of an image using the terms enlarged/same size/diminished, upright/inverted and real/virtual",[
  "Give all three: size, way up, real or virtual.",
  {t:"Image types:",sub:[
    "Object beyond 2F: diminished, inverted, real. Used in a camera.",
    "Object at 2F: same size, inverted, real.",
    "Object between F and 2F: enlarged, inverted, real. Used in a projector.",
    "Object between F and the lens: enlarged, upright, virtual. Used as a magnifying glass."]},
  "Do not give two answers that disagree, such as real and virtual."]),
 P("C5","Know that a virtual image is formed when diverging rays are extrapolated backwards and does not form a visible projection on a screen",[
  "A virtual image is where diverging rays seem to come from when traced back. It cannot be shown on a screen.",
  "A real image is where rays really meet. It can be shown on a screen."]),
 P("S6","Draw and use ray diagrams for the formation of a virtual image by a converging lens",[
  "Object between F and the lens. The two rays diverge after the lens. Extend them back, dashed, on the object side. They meet at the virtual image, which is upright and enlarged."]),
 P("S7","Describe the use of a single lens as a magnifying glass",[
  "§ Put the object between the lens and F, closer to the lens than the focal length.",
  "§ The image is on the same side of the lens as the object and further from the lens than the object. It is upright, enlarged and virtual."]),
 P("S8","Describe the use of converging and diverging lenses to correct long-sightedness and short-sightedness",[
  "Short sight: distant objects are blurred because the image forms in front of the retina. A diverging lens corrects it.",
  "Long sight: near objects are blurred because the image forms behind the retina. A converging lens corrects it."])
]),
SL("3.2.4","Dispersion of light",[
 P("C1","Describe the dispersion of light as illustrated by the refraction of white light by a glass prism",[
  "Dispersion: white light splits into its colours when it refracts in a prism, because each colour refracts by a different amount.",
  "Violet refracts most, red refracts least."]),
 P("C2","Know the traditional seven colours of the visible spectrum in order of frequency and in order of wavelength",[
  "Red, orange, yellow, green, blue, indigo, violet.",
  "Red has the longest wavelength and lowest frequency. Violet has the shortest wavelength and highest frequency.",
  "§ Blue light has a shorter wavelength than red light. Explain colour with wavelength, not with redshift."]),
 P("S3","Recall that visible light of a single frequency is described as monochromatic",[
  "Monochromatic light has a single frequency, so a single colour."])
])];

SLIDES["3.3"]=[
SL("3.3 A","The spectrum, its uses and its dangers",[
 P("C1","Know the main regions of the electromagnetic spectrum in order of frequency and in order of wavelength",[
  "Increasing frequency, decreasing wavelength: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays.",
  "Infrared has a lower frequency than visible light, for example lower than green light.",
  "Gamma rays and radio waves travel at the same speed in a vacuum, 3.0 × 10⁸ m / s.",
  {t:"Typical uses:",sub:["Cancer treatment and sterilising food use gamma rays. Bluetooth uses radio waves.","Optical fibres use infrared. Security marking uses ultraviolet. Wireless internet uses microwaves."]},
  "Microwaves do not sterilise food. Optical fibres do not use ultraviolet. Security marking does not use infrared."]),
 P("C2","Know that all electromagnetic waves travel at the same high speed in a vacuum",[
  "All electromagnetic waves travel at the same speed in a vacuum. They are all transverse."]),
 P("C3","Describe typical uses of the different regions of the electromagnetic spectrum",[
  {t:"Uses by region:",sub:[
    "(a) Radio waves: radio and television transmissions, astronomy, radio frequency identification RFID.",
    "(b) Microwaves: satellite television, mobile phones, microwave ovens.",
    "(c) Infrared: electric grills, remote controls for televisions, intruder alarms, thermal imaging, optical fibres.",
    "(d) Visible light: vision, photography, illumination.",
    "(e) Ultraviolet: security marking, detecting fake bank notes, sterilising water.",
    "(f) X-rays: medical scanning, security scanners.",
    "§ (g) Gamma rays: sterilising food and medical equipment, detection of cancer, treatment of cancer."]},
  "Increasing wavelength order of devices: security scanners use X-rays, intruder alarms use infrared, mobile phones use microwaves.",
  "Imaging of bones, cancer treatment, and detection of faults in metal. Any valid use scores."]),
 P("C4","Describe the harmful effects on people of excessive exposure to electromagnetic radiation",[
  {t:"Harmful effects:",sub:[
    "(a) Microwaves: internal heating of body cells.",
    "(b) Infrared: skin burns.",
    "(c) Ultraviolet: damage to surface cells and eyes, which can lead to skin cancer and eye conditions.",
    "§ (d) X-rays and gamma rays: mutation or damage to cells in the body."]},
  "Skin issues is too vague for gamma rays."]),
 P("S6","Know that the speed of electromagnetic waves in a vacuum is 3.0 × 10⁸ m / s and is approximately the same in air",[
  "{{ c = 3.0 × 10⁸ m / s }} in a vacuum, about the same in air.",
  "Give the speed of radio waves in air to two significant figures, 3.0 × 10⁸ m / s. One significant figure is not the full value."])
]),
SL("3.3 B","Communication with electromagnetic waves",[
 P("C5","Know that communication with artificial satellites is mainly by microwaves: (a) some satellite phones use low orbit artificial satellites (b) some satellite phones and direct broadcast satellite television use geostationary satellites",[
  "Satellites communicate mainly with microwaves.",
  "(a) Low orbit satellites, about 1000 km high, move fast across the sky. Short distance, so little time delay.",
  "(b) Geostationary satellites, about 36 000 km above the equator, orbit once in 24 hours and stay above one point. Used for satellite television and some satellite phones.",
  "Geostationary phone calls have a noticeable delay, because the microwaves, at the same speed, travel a much longer distance up and down."]),
 P("S7","Know that many important systems of communications rely on electromagnetic radiation",[
  {t:"Systems that use electromagnetic radiation:",sub:[
    "(a) Mobile phones and wireless internet use microwaves: microwaves can penetrate some walls and need only a short aerial.",
    "(b) Bluetooth uses radio waves: they pass through walls, but the signal is weakened.",
    "(c) Optical fibres, visible light or infrared, are used for cable television and high-speed broadband: glass is transparent to these.",
    "Visible light and short-wavelength infrared can carry high rates of data."]},
  "Radio signals lose energy and become weaker when they pass through walls."]),
 P("S8","Know the difference between a digital and analogue signal",[
  "Analogue: varies continuously, can have any value.",
  "Digital: only two values, on and off, or 1 and 0.",
  "A digital signal has only discrete values, such as 1 or 0. It does not have a continuous range of values."]),
 P("S9","Know that a sound can be transmitted as a digital or analogue signal",[
  "A microphone gives an analogue signal. It can be sent as it is, or sampled and changed to a digital signal."]),
 P("S10","Explain the benefits of digital signalling including increased rate of transmission of data and increased range due to accurate signal regeneration",[
  {t:"Signals get weaker and pick up noise over distance, so they must be amplified, or regenerated.",sub:[
    "Analogue: the amplifier also amplifies the noise.",
    "Digital: the regenerator only needs to decide 1 or 0, so it removes the noise and makes an accurate copy. This gives a longer range.",
    "Digital also allows a higher rate of transmission of data."]}])
])];

SLIDES["3.4"]=[
SL("3.4 A","Sound: production, nature and speed",[
 P("C1","Describe the production of sound by vibrating sources",[
  "Sound is made by vibrating objects, such as a guitar string, a loudspeaker cone or vocal cords."]),
 P("C2","Describe the longitudinal nature of sound waves",[
  "Sound is a longitudinal wave. Air particles vibrate parallel to the direction the sound travels."]),
 P("C3","State the approximate range of frequencies audible to humans as 20 Hz to 20 000 Hz",[
  "Human hearing range: 20 Hz to 20 000 Hz. The upper limit falls with age.",
  "Humans hear about 20 Hz to 20 000 Hz. A ferret hears from 16 Hz to 44 000 Hz, so a ferret hears lower and higher frequencies than a human."]),
 P("C4","Know that a medium is needed to transmit sound waves",[
  "Sound needs a medium. It cannot travel through a vacuum.",
  "Bell-jar experiment: an electric bell rings in a jar. As air is pumped out, the sound gets quieter, but the bell is still seen to vibrate."]),
 P("C5","Know that the speed of sound in air is approximately 330–350 m / s",[
  "Speed of sound in air: about 330 m / s to 350 m / s."]),
 P("S10","Describe compression and rarefaction",[
  "Compression: a region where particles are closer together, at higher pressure.",
  "Rarefaction: a region where particles are further apart, at lower pressure.",
  "One wavelength = distance from one compression to the next."]),
 P("S11","Know that, in general, sound travels faster in solids than in liquids and faster in liquids than in gases",[
  "Speed: solids, about 5000 m / s in steel, then liquids, about 1500 m / s in water, then gases, about 340 m / s in air."])
]),
SL("3.4 B","Measuring sound, loudness, pitch, echoes and ultrasound",[
 P("C6","Describe a method involving a measurement of distance and time for determining the speed of sound in air",[
  {t:"Echo method:",ol:true,sub:["Stand a measured distance, for example 100 m, from a large wall. Measure with a tape measure.","Clap and time the echo. Better: clap in rhythm with the echoes and time 20 claps.","The sound travels to the wall and back: distance = 2 × 100 m.","v = 2d ÷ t. Repeat and average."]},
  "Two-observer method: one person makes a flash and a bang far away. The other starts a stopwatch at the flash and stops it at the bang. v = d ÷ t."]),
 P("C7","Describe how changes in amplitude and frequency affect the loudness and pitch of sound waves",[
  "Larger amplitude: louder sound. Higher frequency: higher pitch.",
  "On an oscilloscope: tallest trace = loudest. Fewest waves across the screen = lowest frequency = lowest pitch.",
  "A train sounds louder when closer because the wave has a larger amplitude."]),
 P("C8","Describe an echo as the reflection of sound waves",[
  "An echo is a reflected sound wave. Hard flat surfaces reflect sound well."]),
 P("C9","Define ultrasound as sound with a frequency higher than 20 kHz",[
  "Ultrasound: sound with a frequency higher than 20 kHz. Humans cannot hear it."]),
 P("S12","Describe the uses of ultrasound in non-destructive testing of materials, medical scanning of soft tissue and sonar including calculation of depth or distance from time and wave speed",[
  {t:"Uses of ultrasound:",sub:[
    "Non-destructive testing: ultrasound reflects from cracks inside metal. Early echoes show a flaw.",
    "Medical scanning: ultrasound reflects at boundaries between soft tissues, for example to see a fetus. It is safer than X-rays.",
    "Sonar: a ship sends ultrasound down and times the echo from the sea bed or a shoal of fish."]},
  "{{ depth = v × t ÷ 2 }}."])
])];

/* data/ch4.js */
SLIDES["4.1"]=[
SL("4.1 A","Magnets and magnetic materials",[
 P("C1","Describe the forces between magnetic poles and between magnets and magnetic materials, including the use of the terms north pole (N pole), south pole (S pole), attraction and repulsion, magnetised and unmagnetised",[
  {t:"Poles and magnetic materials:",sub:["(a) Like poles repel: N and N, S and S.","(b) Unlike poles attract: N and S.","A magnet attracts unmagnetised magnetic materials, with either pole.","Only repulsion proves that an object is a magnet."]}]),
 P("C2","Describe induced magnetism",[
  {t:"A magnetic material near a magnet becomes a magnet itself. This is induced magnetism.",sub:["The end nearest the magnet becomes the opposite pole, so it is attracted.","§ Paper clips and an electromagnet: the core becomes an induced magnet when there is a current. The steel clips are a magnetic material and also become induced magnets, with the opposite pole closest to the electromagnet.","Do not only repeat that the clips are attracted. Explain the induced poles."]}]),
 P("C3","State the differences between the properties of temporary magnets (made of soft iron) and the properties of permanent magnets (made of steel)",[
  "Soft iron: easy to magnetise, easy to lose its magnetism. A temporary magnet. Used in electromagnet cores and transformer cores.",
  "Steel: harder to magnetise, keeps its magnetism. A permanent magnet.",
  "§ Use soft iron for an electromagnet core, not copper. Copper is used for the coil wire."]),
 P("C4","State the difference between magnetic and non-magnetic materials",[
  "Magnetic materials are attracted by a magnet and can be magnetised: iron, steel, nickel, cobalt.",
  "Non-magnetic materials are not attracted: copper, aluminium, wood, plastic, glass."]),
 P("C9","Describe the uses of permanent magnets and electromagnets",[
  "Permanent magnets: fridge doors, compasses, loudspeakers, motors, generators.",
  "Electromagnets: scrapyard cranes, relays, electric bells, circuit breakers, MRI scanners. They can be switched on and off and their strength can be changed."])
]),
SL("4.1 B","Magnetic fields",[
 P("C5","Describe a magnetic field as a region in which a magnetic pole experiences a force",[
  "A magnetic field is a region in which a magnetic pole experiences a force."]),
 P("C6","Draw the pattern and direction of magnetic field lines around a bar magnet",[
  "Lines leave the N pole and go into the S pole. Arrows point from N to S outside the magnet.",
  "§ Field lines leave the N pole. The N pole is not where the lines enter.",
  "Lines never cross. They are closest together at the poles."]),
 P("C7","State that the direction of a magnetic field at a point is the direction of the force on the N pole of a magnet at that point",[
  "§ Field direction is the direction of the force on a N pole at that point. Say N pole, not just magnet.",
  "The force on a north pole is from N to S along the field. Remember that the field direction is the direction of that force."]),
 P("C8","Describe the plotting of magnetic field lines with a compass or iron filings and the use of a compass to determine the direction of the magnetic field",[
  "Iron filings: sprinkle on paper over the magnet and tap. They show the pattern, but not the direction.",
  {t:"Plotting compass:",ol:true,sub:["Put the compass near the N pole. Mark a dot at the tip of its needle.","Move the compass so its tail is on the dot. Mark the new tip.","Repeat until you reach the S pole. Join the dots and add arrows in the direction the needle points."]},
  "§ A compass gives the direction of the field. Iron filings only give the shape."]),
 P("S10","Explain that magnetic forces are due to interactions between magnetic fields",[
  "Two magnets exert forces on each other because their magnetic fields interact. The same idea explains the force on a current-carrying wire in a magnetic field."]),
 P("S11","Know that the relative strength of a magnetic field is represented by the spacing of the magnetic field lines",[
  "Lines closer together: stronger field. Lines further apart: weaker field."])
])];

SLIDES["4.2"]=[
SL("4.2.1","Electric charge",[
 P("C1","State that there are positive and negative charges",[
  "There are two types of charge: positive and negative."]),
 P("C2","State that positive charges repel other positive charges, negative charges repel other negative charges, but positive charges attract negative charges",[
  "(a) Like charges repel: positive and positive, negative and negative.",
  "(b) Unlike charges attract: positive and negative.",
  "Two rods that repel have the same charge: both gained electrons, or both lost electrons."]),
 P("C3","Describe simple experiments to show the production of electrostatic charges by friction and to show the detection of electrostatic charges",[
  "Production: rub a polythene rod with a dry cloth. Hang it from a thread. Bring a second charged rod close and watch it repel or attract.",
  ]),
 P("C4","Explain that charging of solids by friction involves only a transfer of negative charge (electrons)",[
  "Only electrons move when you rub two solids. Positive charges stay in the nuclei.",
  "The object that gains electrons becomes negative. The object that loses electrons becomes positive, with an equal size of charge."]),
 P("C5","Describe an experiment to distinguish between electrical conductors and insulators",[
  "Connect a cell, a lamp and two crocodile clips in series. Clip the test material between the clips.",
  "If the lamp lights, or an ammeter shows a current, the material is a conductor. If not, it is an insulator."]),
 P("C6","Recall and use a simple electron model to explain the difference between electrical conductors and insulators and give typical examples",[
  "Conductors, such as metals and graphite, have free electrons that can move through the material.",
  "Insulators, such as plastic, rubber, glass and dry wood, have no free electrons. Electrons are held in their atoms."]),
 P("S7","State that charge is measured in coulombs",[
  "Charge Q is measured in coulombs, C."]),
 P("S8","Describe an electric field as a region in which an electric charge experiences a force",[
  "An electric field is a region in which an electric charge experiences a force."]),
 P("S9","State that the direction of an electric field at a point is the direction of the force on a positive charge at that point",[
  "Field direction is the direction of the force on a positive charge. Field lines go from + to −.",
  "Field lines around the sphere are radial, touch the sphere and are equally spaced all around it. The arrows point towards the sphere."]),
 P("S10","Describe simple electric field patterns, including the direction of the field: (a) around a point charge (b) around a charged conducting sphere (c) between two oppositely charged parallel conducting plates",[
  "(a) Point charge: straight radial lines. Outwards for a positive charge, inwards for a negative charge.",
  "(b) Charged sphere: radial lines from the surface, same as a point charge at the centre.",
  "(c) Parallel plates: straight, parallel, equally spaced lines from the + plate to the − plate. The field is uniform."])
]),
SL("4.2.2","Electric current",[
 P("C1","Know that electric current is related to the flow of charge",[
  "Electric current is a flow of charge."]),
 P("C2","Describe the use of ammeters (analogue and digital) with different ranges",[
  {t:"Using an ammeter:",sub:["Connect an ammeter in series. It measures current in A or mA.","Choose a range just above the expected current for best precision.","Digital meters: easier to read, no parallax error, higher resolution. Read the unit prefix carefully: 290 mA = 0.290 A."]},
  "A current of 11.5 A flows through a heater. Current is the charge passing a point per unit time."]),
 P("C3","Describe electrical conduction in metals in terms of the movement of free electrons",[
  "§ In a metal, current is a flow of free electrons. Not a flow of ions or protons.",
  "Copper is a good electrical conductor because electrons can flow freely through it."]),
 P("C4","Know the difference between direct current (d.c.) and alternating current (a.c.)",[
  "Direct current flows in one direction only, for example from a cell.",
  "Alternating current changes direction many times every second, for example mains at 50 Hz or 60 Hz."]),
 P("S5","Define electric current as the charge passing a point per unit time; recall and use the equation I = Q / t",[
  "§ Electric current is the charge passing a point per unit time.",
  "{{ I = Q / t }}.",
  "Do not confuse current with energy per unit charge, which is p.d."]),
 P("S6","State that conventional current is from positive to negative and that the flow of free electrons is from negative to positive",[
  "Conventional current: from + to − outside the cell. Electrons flow the other way, from − to +."])
]),
SL("4.2.3","Electromotive force and potential difference",[
 P("C1","Define electromotive force (e.m.f.) as the electrical work done by a source in moving a unit charge around a complete circuit",[
  "E.m.f. is the electrical work done by a source in moving a unit charge around a complete circuit."]),
 P("C2","Know that e.m.f. is measured in volts (V)",[
  "Unit of e.m.f.: volt, V. Not mA and not J.",
  "§"]),
 P("C3","Define potential difference (p.d.) as the work done by a unit charge passing through a component",[
  "P.d. is the work done by a unit charge passing through a component."]),
 P("C4","Know that the p.d. between two points is measured in volts (V)",[
  "1 V = 1 J / C."]),
 P("C5","Describe the use of voltmeters (analogue and digital) with different ranges",[
  "Connect a voltmeter in parallel with the component.",
  "§ In a circuit drawing: ammeter in series with the lamps, voltmeter in parallel across them. Learn the symbols: a circle with A, a circle with V."]),
 P("S6","Recall and use the equation for e.m.f. E = W / Q",[
  "{{ E = W / Q }}."]),
 P("S7","Recall and use the equation for p.d. V = W / Q",[
  "{{ V = W / Q }}. Energy transferred in a component = V × Q."])
]),
SL("4.2.4","Resistance",[
 P("C1","Recall and use the equation for resistance R = V / I",[
  "{{ R = V / I }}. Unit Ω.",
  "Change mA to A first. 4.6 mA = 4.6 × 10⁻³ A.",
  "Resistance = V ÷ I. It is not the gradient of the current–potential difference graph, which is the inverse of resistance."]),
 P("C2","Describe an experiment to determine resistance using a voltmeter and an ammeter and do the appropriate calculations",[
  {t:"Method:",ol:true,sub:["Connect the resistor in series with an ammeter, a power supply, a switch and a variable resistor.","Connect a voltmeter in parallel with the resistor.","Close the switch, read V and I, then open the switch.","Change the variable resistor and repeat for several readings.","Calculate R = V ÷ I for each, then take the mean, or plot V against I and use the gradient."]},
  {t:"Precautions:",sub:["Open the switch after each reading to stop the resistors and wires heating up, and to stop the battery discharging.","Give answers to 2 significant figures. Round, do not cut off: 7.66 becomes 7.7, not 7.6."]},
  "Planning, electrodes in a liquid: measure the distance between the electrodes, and record the current at each distance (at least five distances). Keep the p.d. constant. Plot current against distance, or compare current with distance in a table."]),
 P("C3","State, qualitatively, the relationship of the resistance of a metallic wire to its length and to its cross-sectional area",[
  "Longer wire: larger resistance. Thicker wire: smaller resistance.",
  "Plot resistance against length. Find the gradient with a triangle on the best-fit line, using at least half of the line. The gradient of a straight line through the origin shows R is directly proportional to length.",
  "Resistance depends on length and on cross-sectional area. Doubling the length doubles the resistance. Doubling the area halves it. Check both changes, not only one."]),
 P("S4","Sketch and explain the current–voltage graphs for a resistor of constant resistance, a filament lamp and a diode",[
  "Fixed resistor, or metal wire at constant temperature: straight line through the origin. I is proportional to V.",
  "Filament lamp: curve that gets less steep. As current increases, the filament gets hotter and its resistance increases.",
  "Diode: almost no current in reverse. In the forward direction, current rises steeply after a small p.d."]),
 P("S5","Recall and use the following relationship for a metallic electrical conductor: (a) resistance is directly proportional to length (b) resistance is inversely proportional to cross-sectional area",[
  "(a) R ∝ L: double the length gives double the resistance.",
  "(b) R ∝ 1 / A: double the cross-sectional area gives half the resistance.",
  "Double the diameter gives 4 times the area, so a quarter of the resistance.",
])]),
SL("4.2.5","Electrical energy and electrical power",[
 P("C1","Understand that electric circuits transfer energy from a source of electrical energy, such as an electrical cell or mains supply, to the circuit components and then into the surroundings",[
  "The cell or mains transfers energy to components. The components transfer it to the surroundings, for example as light and thermal energy."]),
 P("C2","Recall and use the equation for electrical power P = IV",[
  "{{ P = IV }}. Unit W.",
  "§",
  "Do not divide V by I. That gives resistance."]),
 P("C3","Recall and use the equation for electrical energy E = IVt",[
  "{{ E = IVt }}. Time must be in seconds.",
  "§",
  "Charge passing = current × time. Do not multiply the supply voltage by the power in watts to find charge."]),
 P("C4","Define the kilowatt-hour (kW h) and calculate the cost of using electrical appliances where the energy unit is the kW h",[
  "1 kW h is the energy transferred by a 1 kW appliance in 1 hour. 1 kW h = 3.6 × 10⁶ J.",
  "{{ energy (kW h) = power (kW) × time (h) }}. §",
  "Cost = number of kW h × price per kW h. Do not change to joules if the question asks for kW h."])
])];

SLIDES["4.3"]=[
SL("4.3.1","Circuit diagrams and circuit components",[
 P("C1","Draw and interpret circuit diagrams containing cells, batteries, power supplies, generators, potential dividers, switches, resistors (fixed and variable), heaters, thermistors (NTC only), light-dependent resistors (LDRs), lamps, motors, bells, ammeters, voltmeters, magnetising coils, transformers, fuses and relays and know how these components behave in the circuit",[
  {t:"Learn each symbol.",sub:["Cell: long line positive, short line negative. Battery: two or more cells.","Fuse: a rectangle with a line through it.","Heater: a rectangle with parallel lines inside. Lamp: a circle with a cross.","Thermistor, NTC: resistance decreases when temperature increases.","LDR: resistance decreases when light intensity increases.","Variable resistor: changes the current in the circuit.","Relay: a small current in a coil switches a larger current in a second circuit."]}]),
 P("S2","Draw and interpret circuit diagrams containing diodes and light-emitting diodes (LEDs) and know how these components behave in the circuit",[
  "A diode lets current flow in one direction only, the direction of the arrow in the symbol. Two diodes in series must both point the same way for current to flow.",
  "An LED is a diode that gives out light when current flows forwards.",
])]),
SL("4.3.2","Series and parallel circuits",[
 P("C1","Know that the current at every point in a series circuit is the same",[
  "Series: the same current everywhere."]),
 P("C2","Know how to construct and use series and parallel circuits",[
  "Series: one loop. Parallel: separate branches, each connected across the supply."]),
 P("C3","Calculate the combined e.m.f. of several sources in series",[
  "Add the e.m.f.s if the cells point the same way. Subtract one that points the other way."]),
 P("C4","Calculate the combined resistance of two or more resistors in series",[
  "{{ R = R₁ + R₂ + R₃ }}. §",
  "Do not divide by the number of lamps. That is the rule for identical resistors in parallel."]),
 P("C5","State that, for a parallel circuit, the current from the source is larger than the current in each branch",[
  "The current from the source equals the sum of the branch currents, so it is the largest current in the circuit. An ammeter next to the source reads the highest value."]),
 P("C6","State that the combined resistance of two resistors in parallel is less than that of either resistor by itself",[
  "Adding a branch gives the current another path, so the total resistance decreases."]),
 P("C7","State the advantages of connecting lamps in parallel in a lighting circuit",[
  "Each lamp gets the full supply p.d., so it is bright.",
  "Each lamp can be switched on and off on its own.",
  "If one lamp breaks, the others stay on."]),
 P("S8","Recall and use in calculations, the fact that: (a) the sum of the currents entering a junction in a parallel circuit is equal to the sum of the currents that leave the junction (b) the total p.d. across the components in a series circuit is equal to the sum of the individual p.d.s across each component (c) the p.d. across an arrangement of parallel resistances is the same as the p.d. across one branch",[
  "(a) Current in = current out at a junction.",
  "(b) Series: V = V₁ + V₂ + …",
  "(c) Parallel: same p.d. across every branch."]),
 P("S9","Explain that the sum of the currents into a junction is the same as the sum of the currents out of the junction",[
  "Charge is conserved. Charge cannot be stored or lost at a junction, so the charge flowing in per second equals the charge flowing out per second."]),
 P("S10","Calculate the combined resistance of two resistors in parallel",[
  "{{ 1 / R = 1 / R₁ + 1 / R₂ }}, or {{ R = R₁R₂ ÷ (R₁ + R₂) }}.",
  "Network check: four identical resistors R as two parallel pairs of two in series give R again. In the 2026 practical, 7.5 Ω and 7.7 Ω were the same within the limits of experimental accuracy, about 10%."])
]),
SL("4.3.3","Action and use of circuit components",[
 P("C1","Know that the p.d. across an electrical conductor increases as its resistance increases for a constant current",[
  "V = IR, so for the same current, a larger resistance has a larger p.d.",
  "In series, the larger resistor gets the larger share of the supply p.d. If voltmeter 1 across X reads more than voltmeter 2 across Y, the current is the same but X has the larger resistance."]),
 P("S2","Describe the action of a variable potential divider",[
  {t:"A potential divider is two resistors in series across a supply. The output is the p.d. across one of them.",sub:["With a thermistor or LDR as one resistor, the output changes with temperature or light. This is used in sensor circuits, such as fire alarms and automatic lights.","Recognise a potential divider when two components are in series across a supply. The p.d. is shared in the ratio of their resistances.","Check whether a circuit is a potential divider before you calculate with it."]}]),
 P("S3","Recall and use the equation for two resistors used as a potential divider R₁ / R₂ = V₁ / V₂",[
  "{{ R₁ / R₂ = V₁ / V₂ }}.",
  "In a circuit with a diode in the wrong direction, no current flows in that branch, so the p.d. across R1 is zero. The p.d. ratio across R2 : R3 is written as x : y, for example 1 : 2, and not 2 : 1."])
])];

SLIDES["4.4"]=[
SL("4.4","Electrical safety",[
 P("C1","State the hazards of: (a) damaged insulation (b) overheating cables (c) damp conditions (d) excess current from overloading of plugs, extension leads, single and multiple sockets when using a mains supply",[
  {t:"Hazards:",sub:["§ (a) Damaged insulation: electric shock, electrocution, or fire. A hazard is a danger to people, not a fault such as the laptop does not charge.","(b) Overheating cables: the insulation melts, which can cause fire.","(c) Damp conditions: water conducts, so there is a risk of electric shock.","(d) Overloading plugs and sockets: too much current, so cables overheat, which can cause fire."]}]),
 P("C2","Know that a mains circuit consists of a live wire (line wire), a neutral wire and an earth wire and explain why a switch must be connected to the live wire for the circuit to be switched off safely",[
  "Live, or line, wire: carries the high alternating p.d. Neutral wire: completes the circuit, near 0 V. Earth wire: a safety wire.",
  "§ The switch is in the live wire, so when it is off, the device is disconnected from the mains voltage.",
  "If the switch were in the neutral wire, the device would still be live when switched off, so touching it could give a shock."]),
 P("C3","Explain the use and operation of trip switches and fuses and choose appropriate fuse ratings and trip switch settings",[
  "Fuse: a thin wire in the live wire. If the current is too large, it heats up and melts, which breaks the circuit.",
  "Trip switch, or circuit breaker: an electromagnet switch that opens when the current is too large. It can be reset.",
  "A fuse melts (or blows) when a large current flows, and this breaks the circuit. A fuse rating is chosen just above the normal current: for 11.5 A, a 13 A fuse is suitable."]),
 P("C4","Explain why the outer casing of an electrical appliance must be either non-conducting (double-insulated) or earthed",[
  {t:"If the live wire comes loose and touches a metal case, the case becomes live.",sub:["Earthed case: a large current flows through the low-resistance earth wire to the ground. This melts the fuse and disconnects the supply, so a person does not get a shock.","The earth wire must have a low resistance, not a high resistance."]},
  "Double-insulated appliance: the case is plastic, an insulator, so it cannot become live."]),
 P("C5","State that a fuse without an earth wire protects the circuit and the cabling for a double-insulated appliance",[
  "A double-insulated appliance has no earth wire. The fuse still protects the circuit and the cable from too much current.",
  "The earth wire prevents electric shock. If the live wire touches the metal casing, the current goes to earth, not through the user.",
  "A fuse does not prevent electric shock. Do not confuse the purpose of the earth wire with the purpose of the fuse."])
])];

SLIDES["4.5"]=[
SL("4.5.1","Electromagnetic induction",[
 P("C1","Know that a conductor moving across a magnetic field or a changing magnetic field linking with a conductor can induce an e.m.f. in the conductor",[
  "An e.m.f. is induced when a conductor cuts magnetic field lines, or when the magnetic field through a coil changes.",
  "No relative movement or no change in field: no induced e.m.f."]),
 P("C2","Describe an experiment to demonstrate electromagnetic induction",[
  {t:"Method:",ol:true,sub:["Connect a coil to a sensitive centre-zero meter.","Push a bar magnet into the coil: the needle moves one way.","Hold the magnet still: no reading.","Pull the magnet out: the needle moves the other way.","Move it faster: a larger reading."]}]),
 P("C3","State the factors affecting the magnitude of an induced e.m.f.",[
  "A larger e.m.f. with: faster movement, a stronger magnet, more turns on the coil.",
  "A coil with an iron core also increases the e.m.f."]),
 P("S4","Know that the direction of an induced e.m.f. opposes the change causing it",[
  "The induced current makes a magnetic field that opposes the change."]),
 P("S5","State and use the relative directions of force, field and induced current",[
  {t:"Fleming's right-hand rule (generators): use your right hand. Hold the thumb, first finger and second finger at right angles.",sub:["Thumb = motion of the wire (or of the magnet relative to the wire).","First finger = field, N to S.","Second finger = induced current, + to −.","The motion, field and current are at right angles to each other.","Electrons flow the opposite way to conventional current."]},
  "Remember: the right hand is for the generator, where motion makes the current. The left hand is for the motor, where current makes the motion.",
  "In a multiple-choice question, rule out every direction that is not perpendicular to both the current and the field."])
]),
SL("4.5.2","The a.c. generator",[
 P("S1","Describe a simple form of a.c. generator (rotating coil or rotating magnet) and the use of slip rings and brushes where needed",[
  {t:"A coil rotates in a magnetic field. The sides of the coil cut field lines, so an e.m.f. is induced.",sub:["The e.m.f. reverses every half turn, so the output is alternating.","Slip rings turn with the coil. Carbon brushes press on them and connect the coil to the outside circuit without the wires twisting.","Rotating magnet type, such as a bicycle dynamo: the magnet turns inside a fixed coil, so no slip rings are needed."]}]),
 P("S2","Sketch and interpret graphs of e.m.f. against time for simple a.c. generators and relate the position of the generator coil to the peaks, troughs and zeros of the e.m.f.",[
  {t:"The graph is a sine-shaped curve.",sub:["Peak or trough: the coil is parallel to the field lines. The sides cut the lines fastest.","Zero: the coil is perpendicular to the field lines. The sides move along the lines and do not cut them."]},
  "Faster rotation: higher peaks and higher frequency, more cycles in the same time.",
  "Stronger magnet or more turns: higher peaks only, the frequency stays the same. Only a change of speed changes the frequency."])
]),
SL("4.5.3","Magnetic effect of a current",[
 P("C1","Describe the pattern and direction of the magnetic field due to currents in straight wires and in solenoids",[
  "Straight wire: concentric circles around the wire. The circles are closer together near the wire, where the field is strong.",
  {t:"Right-hand grip rule for a straight wire:",sub:["Grip the wire with your right hand.","Thumb points along the conventional current, + to −.","Fingers curl in the direction of the field lines.","If the current reverses, the field direction reverses."]},
  {t:"Right-hand grip rule for a solenoid:",sub:["Grip the coil so that the fingers curl the way the current flows round the turns.","Thumb points to the N pole of the solenoid.","Solenoid: a field like a bar magnet outside, and strong and nearly uniform inside. The end where the current flows anticlockwise, seen from outside, is the N pole."]}]),
 P("C2","Describe an experiment to identify the pattern of the magnetic field (including direction) due to currents in straight wires and in solenoids",[
  "Pass a vertical wire through a horizontal card. Switch on a large current. Sprinkle iron filings and tap: circles appear.",
  "Put plotting compasses on the card to find the direction. Reverse the current: the compasses reverse.",
  "Same method for a solenoid on a card."]),
 P("C3","Describe how the magnetic effect of a current is used in relays and loudspeakers and give examples of their application",[
  "Relay: a current in the coil magnetises a soft-iron core. It attracts an iron armature, which closes contacts in a second circuit. A small, safe current switches a large current, for example a car starter motor.",
  "Loudspeaker: a.c. in a coil in the field of a permanent magnet. The force on the coil changes direction, so the coil and cone vibrate at the frequency of the current and make sound.",
  "A loudspeaker uses the magnetic effect of a current, as does a relay. A potential divider does not use the magnetic effect."]),
 P("S4","State the qualitative variation of the strength of the magnetic field around straight wires and solenoids",[
  "Straight wire: field is strongest close to the wire and weaker further away. The circles are further apart further out.",
  "Solenoid: field is strongest and uniform inside. Weaker outside."]),
 P("S5","Describe the effect on the magnetic field around straight wires and solenoids of changing the magnitude and direction of the current",[
  "Larger current: stronger field. Reversed current: reversed field direction.",
  "Solenoid: more turns or an iron core also make the field stronger."])
]),
SL("4.5.4","Force on a current-carrying conductor",[
 P("C1","Describe an experiment to show that a force acts on a current-carrying conductor in a magnetic field, including the effect of reversing: (a) the current (b) the direction of the field",[
  "Put a loose wire, or a rod on two rails, between the poles of a magnet. Switch on the current. The wire moves.",
  {t:"(a) Reverse only one factor: the force reverses (the effects are alike).",sub:["Reverse the current: the force reverses.","Reverse the field, by swapping the poles: the force reverses."]},
  {t:"(b) Reverse both factors (unlike the cases in (a)): the force is in the original direction.",sub:["Current reversed and field reversed: the two effects cancel."]}]),
 P("S2","Recall and use the relative directions of force, magnetic field and current",[
  "Fleming's left-hand rule for motors: first finger = field, N to S. Second finger = current, + to −. Thumb = force or motion.",
  "The force is perpendicular to both the current and the field.",
  "Reversing both the magnetic field and the current keeps the force in the same direction. Reversing only one of them reverses the force."]),
 P("S3","Determine the direction of the force on beams of charged particles in a magnetic field",[
  "A beam of positive particles acts as a current in its direction of motion. A beam of electrons or β-particles acts as a current in the opposite direction.",
  "Use the left-hand rule. The force is perpendicular to the motion, so the beam moves in a circular arc.",
  "A β-beam bent into a circle in the plane of the page needs a magnetic field into or out of the page, not an electric field."])
]),
SL("4.5.5","The d.c. motor",[
 P("C1","Know that a current-carrying coil in a magnetic field may experience a turning effect and that the turning effect is increased by increasing: (a) the number of turns on the coil (b) the current (c) the strength of the magnetic field",[
  "The forces on the two sides of the coil are in opposite directions, so they make a turning effect.",
  "More turns, larger current, stronger magnet: larger turning effect, faster motor.",
  "An iron core inside the coil also increases the effect."]),
 P("S2","Describe the operation of an electric motor, including the action of a split-ring commutator and brushes",[
  {t:"Operation:",ol:true,sub:["Current flows in the coil. By the left-hand rule, one side is pushed up and the other down. The coil turns.","Brushes, usually carbon, press on the split-ring commutator and carry the current into the coil.","Every half turn, the split ring reverses the current in the coil.","So the force on each side reverses at the right moment, and the coil keeps turning in the same direction.","Momentum carries the coil past the vertical position, where the turning effect is zero."]}])
]),
SL("4.5.6","The transformer",[
 P("C1","Describe the construction of a simple transformer with a soft-iron core, as used for voltage transformations",[
  "Two coils of insulated wire, the primary and the secondary, on a laminated soft-iron core. The coils are not electrically connected."]),
 P("C2","Use the terms primary, secondary, step-up and step-down",[
  "Primary coil: input. Secondary coil: output.",
  "Step-up: more turns on the secondary, so Vs > Vp. Step-down: fewer turns on the secondary, so Vs < Vp."]),
 P("C3","Recall and use the equation Vp / Vs = Np / Ns",[
  "§ {{ Vp / Vs = Np / Ns }}.",
  "Use the transformer equation with the correct input and output values. Mixing up the primary and secondary voltages gives the wrong answer."]),
 P("C4","Describe the use of transformers in high-voltage transmission of electricity",[
  "At the power station, a step-up transformer raises the voltage, for example to 400 kV, for the transmission cables.",
  "Near homes, step-down transformers reduce it to a safe mains voltage, for example 230 V."]),
 P("C5","State the advantages of high-voltage transmission",[
  "Lower current for the same power, so less heating and less energy lost in the cables.",
  "Thinner, cheaper cables can be used, and pylons can be further apart.",
  "A transformer steps up the voltage so that power is transmitted more efficiently. It does not transmit current more efficiently."]),
 P("S6","Explain the principle of operation of a simple iron-cored transformer",[
  {t:"Principle:",ol:true,sub:["An alternating current in the primary coil makes an alternating magnetic field in the soft-iron core.","The core carries this changing field through the secondary coil.","The changing field induces an alternating e.m.f. in the secondary coil."]},
  "A transformer does not work with d.c., because the field does not change."]),
 P("S7","Recall and use the equation for 100% efficiency in a transformer IpVp = IsVs",[
  "{{ IpVp = IsVs }}. Power in = power out.",
  "Step-up 5 times in voltage gives the current 0.2 times. More turns do not increase the current."]),
 P("S8","Recall and use the equation P = I²R to explain why power losses in cables are smaller when the voltage is greater",[
  {t:"§ Power loss in cables: {{ P = I²R }}.",sub:["§ A high voltage reduces the current for the same power. The power transmitted is the same, but the lower current gives less heating effect.","Loss depends on I², so halving the current gives a quarter of the loss.","High voltage does not change the resistance of the wire."]}])
])];

/* data/ch5.js */
SLIDES["5.1"]=[
SL("5.1.1","The atom",[
 P("C1","Describe the structure of an atom in terms of a positively charged nucleus and negatively charged electrons in orbit around the nucleus",[
  "An atom has a very small, positively charged nucleus at the centre. Negatively charged electrons orbit the nucleus.",
  "Most of the atom is empty space. An atom is neutral: number of electrons = number of protons."]),
 P("C2","Know how atoms may form positive ions by losing electrons or form negative ions by gaining electrons",[
  "Losing electrons makes a positive ion. Gaining electrons makes a negative ion."]),
 P("S3","Describe how the scattering of alpha (α) particles by a sheet of thin metal supports the nuclear model of the atom, by providing evidence for: (a) a very small nucleus surrounded by mostly empty space (b) a nucleus containing most of the mass of the atom (c) a nucleus that is positively charged",[
  "Experiment: α-particles are fired at thin gold foil in a vacuum. A detector or fluorescent screen counts them at different angles.",
  "(a) Most α-particles pass straight through: the atom is mostly empty space and the nucleus is very small.",
  "(b) A very few bounce back by more than 90°: the nucleus holds most of the mass.",
  "(c) Some are deflected, repelled, by small angles: the nucleus is positively charged, the same sign as α-particles."])
]),
SL("5.1.2","The nucleus",[
 P("C1","Describe the composition of the nucleus in terms of protons and neutrons",[
  "The nucleus contains protons and neutrons. Both are called nucleons. Electrons are not in the nucleus."]),
 P("C2","State the relative charges of protons, neutrons and electrons as +1, 0 and –1 respectively",[
  "Proton +1, neutron 0, electron −1."]),
 P("C3","Define the terms proton number (atomic number) Z and nucleon number (mass number) A and be able to calculate the number of neutrons in a nucleus",[
  {t:"Proton number Z: number of protons in the nucleus.",sub:["Nucleon number A: number of protons + neutrons.","{{ neutrons = A − Z }}."]},
  "Do not swap protons and neutrons.",
  "In uranium-235, 92 is the proton number (atomic number) and 235 is the nucleon number (mass number)."]),
 P("C4","Use the nuclide notation",[
  "Nuclide notation: A at top left, Z at bottom left, then the symbol. Example: ‹14,6›C is carbon-14, with 14 nucleons and 6 protons.","Neutrons = nucleon number − proton number."]),
 P("C5","Explain what is meant by an isotope and state that an element may have more than one isotope",[
  "§ Isotopes of an element have the same number of protons but a different number of neutrons in the nucleus."]),
 P("S6","Describe the processes of nuclear fission and nuclear fusion as the splitting or joining of nuclei, to include the nuclide equation and qualitative description of mass and energy changes without values",[
  "Fission: a large nucleus, such as uranium-235, absorbs a neutron and splits into two smaller nuclei plus 2 or 3 neutrons. Energy is released.",
  "Fusion: two light nuclei, such as hydrogen, join to make a heavier nucleus, such as helium. Energy is released.",
  {t:"In both, the total mass after is slightly less than the mass before.",sub:["The lost mass is released as energy.","In fission, the products first have kinetic energy, which then becomes thermal energy."]}]),
 P("S7","Know the relationship between the proton number and the relative charge on a nucleus",[
  "Relative charge of a nucleus = proton number Z."]),
 P("S8","Know the relationship between the nucleon number and the relative mass of a nucleus",[
  "Relative mass of a nucleus ≈ nucleon number A, because protons and neutrons each have relative mass 1."])
])];

SLIDES["5.2"]=[
SL("5.2.1","Detection of radioactivity",[
 P("C1","Know what is meant by background radiation",[
  "Background radiation is the ionising radiation that is always around us, from natural and artificial sources."]),
 P("C2","Know the sources that make a significant contribution to background radiation including: (a) radon gas (in the air) (b) rocks and buildings (c) food and drink (d) cosmic rays",[
  "(a) Radon gas in the air, from rocks. Usually the largest part.",
  "(b) Rocks and buildings, such as granite.",
  "(c) Food and drink.",
  "(d) Cosmic rays from space."]),
 P("C3","Know that ionising nuclear radiation can be measured using a detector connected to a counter",[
  "A Geiger–Müller tube is a detector. Connect it to a counter or ratemeter."]),
 P("C4","Use count rate measured in counts / s or counts / minute",[
  "Count rate = number of counts ÷ time."]),
 P("S5","Use measurements of background radiation to determine a corrected count rate",[
  "Measure the background count rate with the source away. Subtract it from the reading with the source.",
  "{{ corrected count rate = measured count rate − background count rate }}. Do not add."])
]),
SL("5.2.2","The three types of nuclear emission",[
 P("C1","Describe the emission of radiation from a nucleus as spontaneous and random in direction",[
  "Emission is spontaneous, nothing triggers it, and random in direction."]),
 P("C2","Identify alpha (α), beta (β) and gamma (γ) emissions from the nucleus by recalling: (a) their nature (b) their relative ionising effects (c) their relative penetrating abilities",[
  {t:"(a) Nature:",sub:["α: a helium nucleus, 2 protons and 2 neutrons. Charge +2.","β: a fast electron from the nucleus. Charge −1.","γ: an electromagnetic wave. No charge, no mass."]},
  "(b) Ionising effect: α strongest, β medium, γ weakest.",
  {t:"(c) Penetration:",sub:["α: stopped by a sheet of paper or a few cm of air.","β: stopped by a few mm of aluminium.","γ: reduced by thick lead or concrete, never fully stopped."]},
  "§ Paper in the beam stops the α-particles. The path of the γ-radiation is unchanged."]),
 P("S3","Describe the deflection of α-particles, β-particles and γ-radiation in electric fields and magnetic fields",[
  {t:"Electric field:",sub:["α curves towards the negative plate.","β curves towards the positive plate, more strongly because it has much less mass.","γ goes straight through.","§ Draw the α path in a smooth curve towards the negative plate, starting where it enters the field. Draw γ as a straight, undeviated line."]},
  {t:"Magnetic field:",sub:["α and β curve in opposite directions, at right angles to the field.","γ is not deflected."]}]),
 P("S4","Explain their relative ionising effects with reference to: (a) kinetic energy (b) electric charge",[
  {t:"(a) α-particles have large mass and large kinetic energy.",sub:["They transfer it in many ionising collisions in a short distance."]},
  {t:"(b) Electric charge:",sub:["α has charge +2, so it pulls electrons off atoms strongly.","β has charge −1, so it is less ionising.","γ has no charge, so it is weakly ionising."]},
  "A strongly ionising radiation loses its energy quickly, so it has low penetration."])
]),
SL("5.2.3","Radioactive decay",[
 P("C1","Know that radioactive decay is a change in an unstable nucleus that can result in the emission of α-particles or β-particles and/or γ-radiation and know that these changes are spontaneous and random",[
  "Radioactive decay: an unstable nucleus changes and emits α, β or γ. It is spontaneous and random. You cannot predict which nucleus decays next."]),
 P("C2","State that during α-decay or β-decay, the nucleus changes to that of a different element",[
  "α-decay and β-decay change the proton number, so the nucleus becomes a different element.",
  "γ-emission does not change the element. Only α-decay and β-decay change one element into another."]),
 P("S3","Know that isotopes of an element may be radioactive due to an excess of neutrons in the nucleus and/or the nucleus being too heavy",[
  "A nucleus is unstable if it has too many neutrons, or if it is too heavy, with too many nucleons."]),
 P("S4","Describe the effect of α-decay, β-decay and γ-emissions on the nucleus, including an increase in stability and a reduction in the number of excess neutrons; the following change in the nucleus occurs during β-emission: neutron → proton + electron",[
  "α-decay: A decreases by 4, Z decreases by 2. The nucleus is lighter and more stable.",
  "β-decay: a neutron changes to a proton and an electron. The electron leaves. A stays the same, Z increases by 1. Excess neutrons decrease.",
  "γ-emission: the nucleus loses energy. A and Z stay the same."]),
 P("S5","Use decay equations, using nuclide notation, to show the emission of α-particles, β-particles and γ-radiation",[
  {t:"Equations:",sub:["α: ‹A,Z›X → ‹A−4,Z−2›Y + ‹4,2›He.","β: ‹A,Z›X → ‹A,Z+1›Y + ‹0,−1›e.","γ: ‹A,Z›X → ‹A,Z›X + γ."]},
  "Check: top numbers add up the same on both sides, and bottom numbers add up the same on both sides."])]),
SL("5.2.4","Half-life",[
 P("C1","Define the half-life of a particular isotope as the time taken for half the nuclei of that isotope in any sample to decay; recall and use this definition in simple calculations, which might involve information in tables or decay curves",[
  "Half-life: the time taken for half the nuclei of that isotope in any sample to decay.",
  {t:"§ Method:",sub:["Number of half-lives = total time ÷ half-life. Then halve that many times.","Do not divide by the number of half-lives. 40 ÷ 3 is wrong."]},
  {t:"A decay graph is a curve that gets less steep, never a straight line.",sub:["After 3 half-lives, 1/8 of the original nuclei remain."]}]),
 P("S2","Calculate half-life from data or decay curves from which background radiation has not been subtracted",[
  "Subtract the background count rate from every reading first, then find the time for the corrected count rate to halve."]),
 P("S3","Explain how the type of radiation emitted and the half-life of an isotope determine which isotope is used for applications including: (a) household fire (smoke) alarms (b) irradiating food to kill bacteria (c) sterilisation of equipment using gamma rays (d) measuring and controlling thicknesses of materials (e) diagnosis and treatment of cancer using gamma rays",[
  {t:"α sources: short range, strongly ionising, stopped by paper or smoke.",sub:["Smoke alarm (a): americium-241. α ionises the air so a small current flows. Smoke absorbs the α, the current drops and the alarm sounds. Long half-life, so it lasts for years."]},
  {t:"β sources: medium range, stopped by a few mm of aluminium.",sub:["Thickness control of paper or thin foil (d): the β count rate falls when the sheet is thicker. α would be stopped completely and γ would pass almost unchanged. Long half-life so the count rate is steady."]},
  {t:"γ sources: long range, weakly ionising, very penetrating.",sub:["Food irradiation (b): γ penetrates the food and kills bacteria. Long half-life. The food does not become radioactive.","Sterilising medical equipment (c): γ penetrates the packaging. Long half-life.","Thick metal sheets (d): only γ passes through, so use γ to measure the thickness.","Cancer treatment (e): γ from outside the body is aimed at the tumour from many angles to kill the cancer cells.","Diagnosis tracers (e): γ emitters with a short half-life, hours, so they leave the body quickly but last long enough to detect."]},
  "Half-life rule: a long half-life for fixed equipment such as alarms, gauges and sterilisers. A short half-life for tracers inside the body."])
]),
SL("5.2.5","Safety precautions",[
 P("C1","State the effects of ionising nuclear radiations on living things, including cell death, mutations and cancer",[
  "Ionising radiation can kill cells, cause mutations in DNA and cause cancer."]),
 P("C2","Describe how radioactive materials are moved, used and stored in a safe way",[
  "Store sources in lead-lined boxes, labelled and locked away.",
  "Move and use them with long tongs, pointing away from the body, for the shortest time possible.",
  "Wear protective clothing. Workers wear dosimeter badges to check their dose."]),
 P("S3","Explain safety precautions for all ionising radiation in terms of reducing exposure time, increasing distance between source and living tissue and using shielding to absorb radiation",[
  {t:"Three precautions:",sub:["Reduce exposure time: less radiation received.","Increase distance: the radiation spreads out and α is absorbed by air, so less reaches the body.","Shielding: lead, concrete or aluminium absorbs radiation before it reaches tissue."]},
  "A lead apron protects the wearer by absorbing some of the radiation. It does not reflect radiation or change the distance."])
])];

/* data/ch6.js */
SLIDES["6.1"]=[
SL("6.1.1","The Earth",[
 P("C1","Know that the Earth is a planet that rotates on its axis, which is tilted, once in approximately 24 hours, and use this to explain observations of the apparent daily motion of the Sun and the periodic cycle of day and night",[
  "§ The Earth rotates, or spins, on its tilted axis once every 24 hours.",
  "The side facing the Sun has day, the other side has night.",
  "The Sun seems to rise in the east, move across the sky and set in the west, because the Earth spins from west to east.",
  "Do not mix up rotate, which is spin on the axis, and orbit, which is travel around the Sun."]),
 P("C2","Know that the Earth orbits the Sun once in approximately 365 days and use this to explain the periodic nature of the seasons",[
  "§ The Earth orbits the Sun once in about 365 days. The orbit is almost circular.",
  "The axis is tilted by about 23.5°. When a hemisphere tilts towards the Sun, it has summer: longer days and sunlight hits it more directly. Tilted away: winter.",
  "Seasons are caused by the tilt, not by the distance from the Sun.",
  "The Earth orbits the Sun once in about 365 days. Light from the Sun takes about 8.3 minutes to reach the Earth.",
  "The seasons happen because the Earth’s rays from the Sun strike the surface at different angles through the year, and the Sun is above the horizon for a different number of hours each day.",
  "A quarter of an orbit takes about a quarter of a year, which is about 91 days."]),
 P("C3","Know that it takes approximately one month for the Moon to orbit the Earth and use this to explain the periodic nature of the Moon's cycle of phases",[
  "The Moon orbits the Earth in about one month, about 27 to 29 days.",
  "The Moon reflects sunlight. Half of it is always lit. As it orbits, we see different amounts of the lit half: new moon, crescent, half, gibbous, full, and back.",
  "The Moon takes about 1 month (27 to 30 days) to orbit the Earth."]),
 P("S4","Define average orbital speed from the equation v = 2πr / T where r is the average radius of the orbit and T is the orbital period; recall and use this equation",[
  "{{ v = 2πr / T }}.",
  "§ r is the average radius of the orbit. T is the orbital period, the time taken to complete one orbit. Radius alone or period alone is not enough.",
  "§ It is an average because the orbit is not exactly circular. r varies, so the speed varies.",
  "§",
  "Satellite: r = radius of the Earth + height.",
  "Do not round in the middle of a calculation. Use 365 days, not 360.",
])]),
SL("6.1.2 A","The Solar System and how it formed",[
 P("C1","Describe the Solar System as containing: (a) one star, the Sun (b) the eight named planets and know their order from the Sun (c) minor planets that orbit the Sun, including dwarf planets such as Pluto and asteroids in the asteroid belt (d) moons, that orbit the planets (e) smaller Solar System bodies, including comets and natural satellites",[
  "(a) One star: the Sun.",
  "(b) Planets in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
  "(c) Minor planets: dwarf planets, such as Pluto, and asteroids, mostly in the belt between Mars and Jupiter.",
  "(d) Moons orbit planets. Asteroids, comets and dwarf planets orbit the Sun.",
  "(e) Comets: ice and dust, very elliptical orbits, tails point away from the Sun when near it."]),
 P("C2","Know that, in comparison to each other, the four planets nearest the Sun are rocky and small and the four planets furthest from the Sun are gaseous and large, and explain this difference by referring to an accretion model for Solar System formation, to include: (a) the model's dependence on gravity (b) the presence of many elements in interstellar clouds of gas and dust (c) the rotation of material in the cloud and the formation of an accretion disc",[
  "Inner planets: small and rocky. Outer planets: large and gaseous.",
  "(a) Gravity pulled a cloud of interstellar gas and dust (a nebula) together. Most of the mass went to the centre and formed the Sun.",
  "(b) The cloud contained many elements, such as hydrogen and heavier elements from earlier stars.",
  "(c) The cloud rotated and flattened into an accretion disc. Particles in the disc collided and stuck together to form planets.",
  "Near the hot Sun, only rocky materials with high melting points could stay solid, so the inner planets are rocky. Further out it was cold, so gases and ices stayed and the outer planets grew large."]),
 P("S7","Know that planets, minor planets and comets have elliptical orbits, and recall that the Sun is not at the centre of the elliptical orbit, except when the orbit is approximately circular",[
  "Orbits are ellipses. The Sun is at one focus, not at the centre. A nearly circular orbit has the Sun almost at the centre."])
]),
SL("6.1.2 B","Gravity, light travel and planetary data",[
 P("C3","Know that the strength of the gravitational field (a) at the surface of a planet depends on the mass of the planet (b) around a planet decreases as the distance from the planet increases",[
  "(a) A planet with more mass has a stronger gravitational field at its surface.",
  "(b) Field strength gets weaker further from the planet.",
  "The gravitational field strength at the surface of a planet increases with the mass of the planet. The orbits of planets are elliptical, not circular."]),
 P("C4","Calculate the time it takes light to travel a significant distance such as between objects in the Solar System",[
  "{{ t = d / v }} with v = 3.0 × 10⁸ m / s."]),
 P("C5","Know that the Sun contains most of the mass of the Solar System and this explains why the planets orbit the Sun",[
  "The Sun has more than 99% of the mass of the Solar System, so its gravity controls the planets' orbits."]),
 P("C6","Know that the force that keeps an object in orbit around the Sun is the gravitational attraction of the Sun",[
  "The gravitational attraction of the Sun keeps planets, asteroids and comets in orbit. It acts towards the Sun, at right angles to the motion for a circular orbit.",
  "The force that keeps the Moon in orbit around the Earth is the gravitational force (attraction)."]),
 P("S8","Analyse and interpret planetary data about orbital distance, orbital duration, density, surface temperature and uniform gravitational field strength at the planet's surface",[
  "Further from the Sun: longer orbital period, and usually lower surface temperature. Venus is hotter than Mercury because of its thick carbon dioxide atmosphere.",
  "Inner rocky planets have high density, about 4 to 5.5 g / cm³. Outer gas giants have low density, about 0.7 to 1.6 g / cm³.",
  "Describe a trend, then give an exception with data from the table."]),
 P("S9","Know that the strength of the Sun's gravitational field decreases and that the orbital speeds of the planets decrease as the distance from the Sun increases",[
  "Further from the Sun: weaker gravitational field and lower orbital speed."]),
 P("S10","Know that an object in an elliptical orbit travels faster when closer to the Sun and explain this using the conservation of energy",[
  "Moving towards the Sun, gravitational potential energy decreases and kinetic energy increases. Total energy stays constant. So the object is fastest when closest to the Sun and slowest when furthest away.",
  "The space station in the background of this site moves on an ellipse with this effect."])
])];

SLIDES["6.2"]=[
SL("6.2.1","The Sun as a star",[
 P("C1","Know that the Sun is a star of medium size, consisting mostly of hydrogen and helium, and that it radiates most of its energy in the infrared, visible light and ultraviolet regions of the electromagnetic spectrum",[
  "The Sun is a medium-sized star, mostly hydrogen and helium.",
  "It radiates most energy as infrared, visible light and ultraviolet."]),
 P("S2","Know that stars are powered by nuclear reactions that release energy and that in stable stars the nuclear reactions involve the fusion of hydrogen into helium",[
  "Stable stars are powered by nuclear fusion of hydrogen into helium. This releases energy.",
  "It is fusion, not fission. Hydrogen makes helium, not the other way.",
  "Stars are made mostly of hydrogen. In a stable star, the inward force of gravity is balanced by the outward pressure from the high temperature in the centre."])
]),
SL("6.2.2","Stars and their life cycle",[
 P("C1","State that: (a) galaxies are each made up of many billions of stars (b) the Sun is a star in the galaxy known as the Milky Way (c) other stars that make up the Milky Way are much further away from the Earth than the Sun is from the Earth (d) astronomical distances can be measured in light-years, where one light-year is the distance travelled in (the vacuum of) space by light in one year",[
  "(a) A galaxy is made up of many billions of stars.",
  "(b) The Sun is a star in the Milky Way galaxy. The Milky Way is a galaxy, not a star or a nebula.",
  "(c) Other stars in the Milky Way are much further away than the Sun.",
  "§ (d) One light-year is the distance travelled in the vacuum of space by light in one year.",
  "A light-year is a distance. It is not a unit of time or speed."]),
 P("S2","Know that one light-year is equal to 9.5 × 10¹⁵ m",[
  "{{ 1 light-year = 9.5 × 10¹⁵ m }}. Check: 3.0 × 10⁸ m / s × 3.15 × 10⁷ s ≈ 9.5 × 10¹⁵ m.",
  "One light-year is about 9.5 × 10¹⁵ m. The diameter of the Milky Way is about 100 000 light-years."]),
 P("S3","Describe the life cycle of a star",[
  {t:"Every star:",ol:true,sub:[
   "(a) Forms from an interstellar cloud of gas and dust that contains hydrogen, a nebula.",
   "(b) Protostar: the cloud collapses and gets hotter, because of its own gravitational attraction.",
   "(c) Stable star: the inward force of gravity is balanced by an outward force due to the high temperature in the centre. Hydrogen fuses to helium.",
   "(d) All stars eventually run out of hydrogen in the core.",
   "(e) Most stars expand to form red giants. More massive stars expand to form red supergiants."]},
  {t:"Less massive star, such as the Sun:",sub:["§ (f) The red giant forms a planetary nebula with a white dwarf star at its centre.","A red giant, not a red supergiant, forms a planetary nebula. The centre is a white dwarf, not a black hole."]},
  {t:"Massive star:",sub:["(g) The red supergiant explodes as a supernova. This forms a nebula with hydrogen and new heavier elements, and leaves a neutron star or a black hole at its centre.","(h) The nebula from a supernova may form new stars with orbiting planets."]},
  "Stars form from a nebula, a cloud of gas and dust. A massive star becomes a red supergiant, then ends as a neutron star or a black hole.",
  "Stars form from interstellar clouds of gas and dust, which are nebulae. Near the end of its life, a star like the Sun becomes a planetary nebula."])
]),
SL("6.2.3","The Universe",[
 P("C1","Know that the Milky Way is one of many billions of galaxies making up the Universe and that the diameter of the Milky Way is approximately 100 000 light-years",[
  "The Universe contains many billions of galaxies. The Milky Way is about 100 000 light-years across."]),
 P("C2","Describe redshift as an increase in the observed wavelength of electromagnetic radiation emitted from receding stars and galaxies",[
  "Redshift: an increase in the observed wavelength of light from stars and galaxies that move away from us. The light shifts towards the red end.",
  "§ The answer is the single word redshift. Longer wavelength alone is not enough."]),
 P("C3","Know that the light emitted from distant galaxies appears redshifted in comparison with light emitted on the Earth",[
  "Compare spectral lines from a galaxy with the same lines from a source on Earth. The galaxy's lines are at longer wavelengths."]),
 P("C4","Know that redshift in the light from distant galaxies is evidence that the Universe is expanding and supports the Big Bang Theory",[
  "Almost all distant galaxies show redshift, so they move away from us. Further galaxies show more redshift, so they move faster.",
  "This means the Universe is expanding, which supports the Big Bang Theory: the Universe began from a single point."]),
 P("S5","Know that microwave radiation of a specific frequency is observed at all points in space around us and is known as cosmic microwave background radiation (CMBR)",[
  "CMBR: microwave radiation of a specific frequency that comes from all directions in space."]),
 P("S6","Explain that the CMBR was produced shortly after the Universe was formed and that this radiation has been expanded into the microwave region of the electromagnetic spectrum as the Universe expanded",[
  "CMBR was produced shortly after the Big Bang as high-energy, short-wavelength radiation.",
  "As the Universe expanded, the wavelength was stretched, so it is now in the microwave region."]),
 P("S7","Know that the speed v at which a galaxy is moving away from the Earth can be found from the change in wavelength of the galaxy's starlight due to redshift",[
  "A larger change in wavelength means a larger speed v away from the Earth."]),
 P("S8","Know that the distance d of a far galaxy can be determined using the brightness of a supernova in that galaxy",[
  "Some supernovae have a known peak brightness. How bright it looks from Earth tells us how far away the galaxy is. Dimmer means further."]),
 P("S9","Define the Hubble constant H₀ as the ratio of the speed at which the galaxy is moving away from the Earth to its distance from the Earth; recall and use the equation H₀ = v / d",[
  "{{ H₀ = v / d }}. Units: per second, s⁻¹, if v is in m / s and d is in m."]),
 P("S10","Know that the current estimate for H₀ is 2.2 × 10⁻¹⁸ per second",[
  "{{ H₀ = 2.2 × 10⁻¹⁸ s⁻¹ }}."]),
 P("S11","Know that the equation d / v = 1 / H₀ represents an estimate for the age of the Universe and that this is evidence for the idea that all the matter in the Universe was present at a single point",[
  "{{ age ≈ d / v = 1 / H₀ }} = 1 ÷ 2.2 × 10⁻¹⁸ = 4.5 × 10¹⁷ s, about 14 billion years.",
  "d / v is the time for a galaxy to travel its distance at its speed. The same value for all galaxies means all matter started at a single point."])
])];

/* data/figs0.js */
/* SVG helpers and the FIGS table. FIGS["slide|block id"] = HTML of one or more SVG drawings.
   Classes: l line, a crimson, t teal, q aqua, d dashed, th thick, fl/fa/ft/fq/fx fills, c centred text, r right text, cap hand-writing caption. */
const FIGS={};
const E=n=>Math.round(n*10)/10;
const sv=(w,h,b,lab)=>'<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" role="img" aria-label="'+lab+'">'+b+'</svg>';
const MK={a:'ahA',t:'ahT',q:'ahQ',l:'ah'};
const ar=(x1,y1,x2,y2,c='a',x='')=>'<line class="'+c+' '+x+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" marker-end="url(#'+(MK[c]||'ah')+')"/>';
const ln=(x1,y1,x2,y2,c='l')=>'<line class="'+c+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
const tx=(x,y,s,c='')=>'<text class="'+c+'" x="'+x+'" y="'+y+'">'+s+'</text>';
const rc=(x,y,w,h,c='l',r=0,x2='')=>'<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" '+x2+'/>';
/* helix(x0,yc,turns,pitch,rx,ry,start): one connected path of elliptical loops (side view of a coil). start: -1 = top, 0 = middle, 1 = bottom */
const helix=(x0,yc,turns,p,rx,ry,start=0)=>{const th0=start===0?0:(start>0?Math.PI/2:-Math.PI/2);let d='';const N=Math.round(turns*36);
 for(let i=0;i<=N;i++){const th=th0+2*Math.PI*turns*i/N;const x=x0+p*(th-th0)/(2*Math.PI)+rx*(Math.cos(th0)-Math.cos(th)),y=yc+ry*Math.sin(th);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);}return d;};
/* cube(x,y,s,d): front face, top face and right face, so it reads as a solid */
const cube=(x,y,s,d)=>rc(x,y,s,s,'fl',1)+pa('M'+x+' '+y+'L'+(x+d)+' '+(y-d)+'H'+(x+s+d)+'L'+(x+s)+' '+y+'Z','fl','style="fill-opacity:.5"')+pa('M'+(x+s)+' '+y+'L'+(x+s+d)+' '+(y-d)+'V'+(y+s-d)+'L'+(x+s)+' '+(y+s)+'Z','fl','style="fill-opacity:.75"');
const ci=(x,y,r,c='l',x2='')=>'<circle class="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'" '+x2+'/>';
const pa=(d,c='l',x2='')=>'<path class="'+c+'" d="'+d+'" '+x2+'/>';
const gr=(inner,cls='',st='')=>'<g class="'+cls+'" style="'+st+'">'+inner+'</g>';
const sine=(x0,x1,cy,A,L,ph=0)=>{let d='';for(let x=x0;x<=x1;x+=1.5){const y=cy-A*Math.sin(2*Math.PI*(x-x0)/L+ph);d+=(d?'L':'M')+E(x)+' '+E(y);}return d;};
const axes=(x,y,w,h,xl,yl)=>ar(x,y,x+w,y,'l')+ar(x,y,x,y-h,'l')+tx(x+w,y+14,xl,'r')+tx(x+5,y-h+6,yl);
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const FG=(...a)=>a.join('');
const wheel=(x,y)=>ci(x,y,6,'fx')+ci(x,y,2,'fq');

/* data/figs1.js */
/* Chapter 1 drawings */
FIGS["1.2 A|C1"]=sv(300,120,
 ln(10,84,290,84,'l th')+rep(5,i=>ln(20+i*60,84,20+i*60,94)+tx(20+i*60,108,(i*20)+' m','c s'))+
 gr(rc(10,52,44,18,'fa',4)+rc(20,40,24,14,'fl',3)+ci(22,72,7,'fx')+ci(44,72,7,'fx'),'f-drive')+
 tx(150,24,'equal gaps, equal times','c cap'),'Car moving along a road');
FIGS["1.3|C4"]=sv(300,150,
 pa('M150 40L130 120H170Z','fl')+ln(60,40,240,40,'l th')+ln(60,40,60,60)+ln(240,40,240,60)+
 pa('M40 60H80L72 78H48Z','fl')+pa('M220 60H260L252 78H228Z','fl')+rc(50,60,20,10,'fa')+rc(230,60,20,10,'ft')+
 ar(60,98,60,128,'a')+ar(240,98,240,128,'a')+tx(60,142,'W₁','c')+tx(240,142,'W₂','c')+tx(150,20,'balanced: m₁ = m₂','c cap'),'Balance comparing two masses');
FIGS["1.4|C2"]=sv(340,190,
 rc(20,40,36,110,'l',3)+rc(21,100,34,49,'fl')+tx(38,28,'V₁','c')+tx(38,166,'water','c s')+
 rc(100,40,36,110,'l',3)+rc(101,82,34,67,'fl')+ci(118,132,12,'fa')+tx(118,28,'V₂','c')+tx(118,166,'object in','c s')+
 ar(66,125,92,125,'q')+tx(180,70,'volume of object','s')+tx(180,86,'V = V₂ − V₁','b ac')+
 rc(200,128,70,10,'fx')+rc(220,112,30,16,'fa',3)+tx(235,160,'mass on balance','c s')+tx(235,174,'ρ = m ÷ V','b ac'),'Density measurement by displacement');
FIGS["1.4|C3"]=sv(340,160,
 rc(20,60,130,80,'l',4)+rc(21,80,128,59,'fl')+rc(55,64,50,34,'fa',3)+tx(85,48,'floats','c')+tx(85,154,'ρ object < ρ liquid','c s')+
 rc(190,60,130,80,'l',4)+rc(191,80,128,59,'fl')+rc(225,112,50,24,'fx',3)+tx(255,48,'sinks','c')+tx(255,154,'ρ object > ρ liquid','c s'),'Floating and sinking');
FIGS["1.5.1 B|C3"]=sv(460,130,
 rc(30,40,50,30,'fl',3)+ar(30,55,0,55,'a')+ar(80,55,126,55,'a')+tx(15,34,'3 N','c s')+tx(104,34,'5 N','c s')+tx(55,100,'resultant 2 N right','c s')+
 rc(190,40,50,30,'fl',3)+ar(240,48,294,48,'a')+tx(300,52,'3 N','s')+ar(240,62,330,62,'t')+tx(336,66,'5 N','s')+tx(215,100,'resultant 8 N right','c s')+
 rc(350,40,50,30,'fl',3)+ar(350,55,320,55,'a')+ar(400,55,430,55,'a')+tx(335,34,'4 N','c s')+tx(415,34,'4 N','c s')+tx(375,100,'resultant 0: balanced','c s'),
 'Resultant of forces on a line');
FIGS["1.5.1 C|C6"]=sv(300,160,
 rc(60,50,90,40,'fl',3)+ln(20,90,190,90,'l th')+rep(9,i=>ln(26+i*18,90,20+i*18,98))+
 ar(150,70,220,70,'a')+tx(224,66,'push','s')+ar(60,86,20,86,'t')+tx(40,116,'friction','c s')+
 ln(150,90,200,108,'q d')+ci(228,124,26,'l','style="fill:var(--bg)"')+
 pa('M207 130L213 118L219 130L225 118L231 130L237 118L243 130','l th')+pa('M207 122L213 110L219 122L225 110L231 122L237 110L243 122','a th')+
 tx(120,152,'rough surfaces lock together','c s')+tx(120,34,'friction opposes motion','c cap'),'Friction on a block');
FIGS["1.5.3|C2"]=sv(300,190,
 pa('M70 40L220 30L250 120L190 170L90 150L60 90Z','fl')+ln(70,10,70,36,'l')+ci(70,40,3,'fx')+tx(80,14,'pin at A','s')+ln(220,10,220,26,'l')+ci(220,30,3,'fx')+tx(228,14,'pin at B','s')+
 ln(70,40,190,122,'a')+ln(220,30,115,127,'t')+ci(150,95,4,'fx')+tx(160,92,'centre of gravity','s ac')+tx(150,184,'plumb lines drawn from A and from B cross at the C of G','c s'),'Centre of gravity of a lamina');
FIGS["1.6|S3"]=sv(480,175,
 tx(110,14,'before collision','c cap')+rc(20,66,70,30,'fl',4)+ci(34,102,7,'fx')+ci(76,102,7,'fx')+tx(55,86,'m₁','c b')+ar(55,56,100,56,'a')+tx(55,46,'velocity u₁','c s')+
 rc(150,66,60,30,'fq',4)+ci(162,102,7,'fx')+ci(198,102,7,'fx')+tx(180,86,'m₂','c b')+tx(180,50,'u₂ = 0 (rest)','c s')+
 tx(365,14,'after collision','c cap')+rc(270,66,70,30,'fl',4)+ci(284,102,7,'fx')+ci(326,102,7,'fx')+tx(305,86,'m₁','c b')+ar(305,56,272,56,'a')+tx(305,46,'velocity v₁','c s')+
 rc(390,66,60,30,'fq',4)+ci(402,102,7,'fx')+ci(438,102,7,'fx')+tx(420,86,'m₂','c b')+ar(420,56,468,56,'a')+tx(420,46,'velocity v₂','c s')+
 ln(10,110,470,110,'l')+tx(240,148,'m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂','c b ac')+tx(240,164,'total momentum before = total momentum after','c s'),'Collision and conservation of momentum');
FIGS["1.8|C2"]=sv(440,160,
 rc(20,40,110,50,'fa',3)+rc(10,90,130,20,'fl')+ar(75,10,75,38,'a')+tx(75,150,'large area: low pressure','c s')+
 rc(240,40,70,50,'fa',3)+pa('M262 90H288L275 106Z','fx')+rc(220,106,110,20,'fl')+ar(275,10,275,38,'a')+tx(275,150,'small area: high pressure','c s'),'Pressure and area');

/* data/figs2.js */
/* Chapter 2 drawings */
const grid=(x,y,n,m,d,c='fq',j=true)=>rep(n*m,i=>ci(x+(i%n)*d,y+Math.floor(i/n)*d,5,c+' f-j'+(1+i%3),''));
FIGS["2.1.1|C1"]=sv(480,150,
 rc(10,30,130,90,'l',4)+grid(30,50,5,4,22)+tx(75,140,'solid: fixed, regular, close','c s')+
 rc(170,30,130,90,'l',4)+grid(190,70,5,3,22)+tx(235,140,'liquid: close, random, slide','c s')+
 rc(330,30,140,90,'l',4)+[[350,50],[420,60],[380,95],[450,100],[360,108],[410,40]].map((p,i)=>ci(p[0],p[1],5,'fq f-j'+(1+i%3))).join('')+tx(400,140,'gas: far apart, fast','c s'),'Particles in solid, liquid and gas');
FIGS["2.1.2|C3"]=sv(300,160,
 rc(30,20,200,110,'l',4)+ln(230,20,230,130,'a th')+
 [[60,40],[110,90],[160,50],[90,110],[190,100],[140,30]].map((p,i)=>ci(p[0],p[1],5,'fq f-j'+(1+i%3))).join('')+
 ar(190,70,226,70,'t')+tx(150,150,'particles hit the wall: force ÷ area = pressure','c s')+tx(262,76,'wall','c s'),'Gas pressure by particle collisions');
FIGS["2.1.3|S3"]=sv(320,170,
 axes(40,140,260,120,'V','p')+pa('M60 40Q85 110 180 124T290 134','a th')+tx(200,70,'pV = constant','b ac')+tx(200,88,'(fixed mass, fixed T)','s')+
 ci(80,81,4,'fx')+ci(180,124,4,'fx')+tx(88,76,'p₁ V₁','s')+tx(182,114,'p₂ V₂','s'),'Pressure and volume of a gas');
FIGS["2.2.1|C2"]=sv(360,150,
 rc(30,50,120,14,'fl')+rc(30,64,120,14,'fa')+tx(90,100,'cold: straight','c s')+tx(90,40,'bimetallic strip','c s')+
 pa('M200 50Q270 56 330 100L326 114Q268 74 200 64Z','fl')+pa('M200 64Q268 74 326 114L322 128Q266 90 200 78Z','fa')+tx(280,40,'hot: bends','c s')+tx(280,142,'brass expands more than iron','c s'),'Bimetallic strip');
FIGS["2.2.3|C4"]=sv(300,180,
 rc(30,90,240,64,'fl')+rep(9,i=>ci(46+i*26,112+(i%3)*14,5,'fq f-j'+(1+i%3)))+
 ci(100,80,5,'fa')+ar(100,76,130,30,'a')+ci(200,70,5,'fa')+ar(200,66,230,20,'a')+tx(150,14,'fastest molecules escape the surface','c s')+tx(150,172,'the liquid left is cooler','c s'),'Evaporation');
FIGS["2.3.1|C1"]=sv(380,150,
 rc(40,56,260,22,'fl')+ci(50,67,4,'fa')+pa('M62 104q-5-7 0-13q2 4 5 5q2-5 0-11q8 8 5 18z','a')+tx(62,126,'flame','c s')+
 rep(5,i=>rc(80+i*50,78,8,14,'fx')+ci(84+i*50,100,5,'fq'))+tx(190,128,'wax drops off the nearer pin first','c s')+tx(190,142,'good conductor: the rod conducts','c s')+ar(60,20,290,20,'a')+tx(175,14,'energy passes along the rod','c s'),'Conduction along a rod');
FIGS["2.3.1|S2"]=sv(400,162,
 rep(6,i=>rep(3,j=>ci(40+i*52,40+j*38,12,'fl f-j'+(1+(i+j)%3))))+
 rep(8,i=>ci(60+i*38,60+(i%3)*30,3,'fq f-j'+(1+i%3)))+
 tx(200,154,'atoms vibrate and pass energy on; free electrons carry it fast in metals','c s'),'Conduction in solids');

/* data/figs3.js */
/* Chapter 3 drawings */
FIGS["3.1 A|C2"]=sv(360,120,
 '<defs><clipPath id="cw1"><rect x="20" y="0" width="320" height="120"/></clipPath></defs>'+
 gr(pa(sine(20,420,60,34,80),'a th f-wave'),'','').replace('<g class="" style="">','<g clip-path="url(#cw1)">')+
 ar(30,108,110,108,'q')+tx(130,112,'energy moves; the medium does not','s'),'Travelling wave');
FIGS["3.2.3|S6"]=sv(380,190,
 ln(10,90,370,90,'l')+pa('M200 20Q216 90 200 160Q184 90 200 20','fl')+ci(140,90,3,'fx')+ci(260,90,3,'fx')+tx(140,106,'F','c s')+tx(260,106,'F','c s')+
 ar(160,90,160,70,'t')+ar(80,90,80,30,'t','d')+
 ln(160,70,200,70,'a')+ar(200,70,330,113,'a')+ln(200,70,80,30,'a d')+ar(160,70,330,155,'q')+ln(160,70,80,30,'q d')+
 tx(190,180,'object inside F: virtual, upright, magnified (magnifying glass)','c s'),'Ray diagram, magnifying glass');
FIGS["3.4 B|C8"]=sv(380,120,
 ci(30,60,10,'fa')+tx(30,90,'source','c s')+ln(330,20,330,100,'l th')+rep(5,i=>ln(330,30+i*14,340,42+i*14))+
 ar(46,48,320,48,'a')+ar(320,72,46,72,'t')+tx(180,40,'sound goes out','c s')+tx(180,92,'echo returns','c s')+tx(180,112,'2d = speed × time','c s ac'),'Echo');
FIGS["3.1 A|C4"]=FIGS["3.1 A|C2"];

/* data/figs4.js */
/* Chapter 4 drawings and the electrical symbols sheet */
const lamp=(x,y)=>ci(x,y,10,'l')+ln(x-7,y-7,x+7,y+7)+ln(x-7,y+7,x+7,y-7);
const wr=(a=30,b=100)=>ln(5,23,a)+'';
const W=(a,b)=>ln(5,23,a,23)+ln(b,23,125,23);
const arcs=(x,n)=>pa('M'+x+' 23'+rep(n,()=>'a7 7 0 0 1 14 0'));
const COMPS=[
 ['cell',W(52,64)+ln(52,8,52,38)+rc(63,15,3,16,'fx')],
 ['battery of cells',W(40,88)+ln(40,8,40,38)+rc(51,15,3,16,'fx')+ln(66,8,66,38)+rc(77,15,3,16,'fx')],
 ['power supply',ln(5,23,40,23)+ln(90,23,125,23)+ci(40,23,3,'fx')+ci(90,23,3,'fx')+tx(65,26,'supply','c')],
 ['d.c. power supply',ln(5,23,40,23)+ln(90,23,125,23)+ci(40,23,3,'fx')+ci(90,23,3,'fx')+tx(28,14,'+','c')+tx(102,14,'−','c')],
 ['a.c. power supply',ln(5,23,40,23)+ln(90,23,125,23)+ci(40,23,3,'fx')+ci(90,23,3,'fx')+pa(sine(52,78,23,6,26),'l')],
 ['fixed resistor',W(35,95)+rc(35,14,60,18)],
 ['variable resistor',W(35,95)+rc(35,14,60,18)+ar(30,42,100,4,'l')],
 ['thermistor',W(35,95)+rc(35,14,60,18)+pa('M28 42H48L82 4','l')],
 ['light-dependent resistor',W(35,95)+rc(35,14,60,18)+ar(38,2,52,13,'l')+ar(52,0,66,11,'l')],
 ['heater',W(32,98)+rc(32,8,66,30,'l',0)+ln(48.5,8,48.5,38,'l')+ln(65,8,65,38,'l')+ln(81.5,8,81.5,38,'l')],
 ['potential divider',W(35,95)+rc(35,14,60,18)+ar(65,2,65,14,'l')],
 ['transformer',ln(5,23,25,23)+ln(105,23,125,23)+arcs(25,2)+arcs(77,2)+ln(60,6,60,40)+ln(70,6,70,40)],
 ['magnetising coil',ln(5,23,34,23)+ln(96,23,125,23)+arcs(34,4).replace('M34 23','M34 23')],
 ['switch',W(35,95)+ci(35,23,3,'fx')+ci(95,23,3,'fx')+ln(35,23,88,6)],
 ['earth or ground',ln(65,2,65,24)+ln(45,24,85,24)+ln(52,31,78,31)+ln(59,38,71,38)],
 ['junction of conductors',ln(5,23,125,23)+ln(65,5,65,42)+ci(65,23,4,'fx')],
 ['lamp',W(50,80)+lamp(65,23)],
 ['motor',W(48,82)+ci(65,23,17,'l')+tx(65,26,'M','c')+pa('M58 31v2.5h14v-2.5','l')],
 ['generator',W(48,82)+rc(48,6,34,34,'l',0)+tx(65,28,'G','c')],
 ['ammeter',W(48,82)+ci(65,23,17,'l')+tx(65,29,'A','c')],
 ['voltmeter',W(48,82)+ci(65,23,17,'l')+tx(65,29,'V','c')],
 ['diode',W(50,84)+pa('M50 8V38L82 23Z','l')+ln(84,8,84,38)],
 ['light-emitting diode',W(50,84)+pa('M50 14V40L82 27Z','l')+ln(84,14,84,40)+ar(70,16,82,4,'l')+ar(80,20,92,8,'l')],
 ['fuse',W(38,92)+rc(38,16,54,14)+ln(38,23,92,23)],
 ['relay coil',ln(65,1,65,45,'l')+rc(46,16,38,14,'fl',0)],
 ['electric bell',pa('M47 24A18 18 0 0 1 83 24Z','l')+ln(58,24,58,44,'l')+ln(72,24,72,44,'l')]
];
const compSheet=names=>'<div class="sym">'+COMPS.filter(c=>!names||names.includes(c[0])).map(c=>'<div>'+sv(130,46,c[1],c[0])+'<span>'+c[0]+'</span></div>').join('')+'</div>';
const magnet=(x,y,flip=false)=>rc(x,y,50,22,flip?'ft':'fa')+rc(x+50,y,50,22,flip?'fa':'ft')+tx(x+25,y+16,flip?'S':'N','c')+tx(x+75,y+16,flip?'N':'S','c');
FIGS["4.2.1|S10"]=sv(480,160,
 ci(70,80,12,'fa')+tx(70,85,'+','c')+rep(8,i=>ar(70+16*Math.cos(i*Math.PI/4),80+16*Math.sin(i*Math.PI/4),70+52*Math.cos(i*Math.PI/4),80+52*Math.sin(i*Math.PI/4),'a'))+
 ci(230,80,12,'ft')+tx(230,85,'−','c')+rep(8,i=>ar(230+52*Math.cos(i*Math.PI/4),80+52*Math.sin(i*Math.PI/4),230+16*Math.cos(i*Math.PI/4),80+16*Math.sin(i*Math.PI/4),'a'))+
 rc(320,20,140,6,'fa')+rc(320,134,140,6,'ft')+tx(310,28,'+','r')+tx(310,142,'−','r')+rep(5,i=>ar(340+i*25,30,340+i*25,130,'a'))+tx(390,156,'uniform field','c s'),'Electric field patterns');
FIGS["4.2.2|C3"]=sv(400,130,
 rc(20,40,360,44,'l',22)+rep(9,i=>ci(50+i*37,62,5,'ft'))+ar(300,110,100,110,'t')+tx(200,126,'electrons drift to the positive terminal','c s')+ar(100,24,300,24,'a')+tx(200,16,'conventional current: + to −','c s'),'Current in a metal');
FIGS["4.2.2|C4"]=sv(420,150,
 axes(20,80,170,60,'t','I')+ln(20,36,190,36,'a th')+tx(105,30,'d.c.: constant direction','c s')+
 ar(230,80,400,80,'l')+ar(230,140,230,20,'l')+pa(sine(230,400,80,30,85),'t th')+tx(315,140,'a.c.: reverses direction','c s'),'d.c. and a.c.');
FIGS["4.2.4|S4"]=sv(520,160,
 axes(30,80,130,70,'V','I')+axes(30,80,0,0,'','')+'' +
 ar(100,80,100,80,'l')+
 axes(30,80,140,60,'','')+ 
 '',
 'x');
delete FIGS["4.2.4|S4"];
const iv=(ox,t,d)=>ar(ox,80,ox+130,80,'l')+ar(ox+65,150,ox+65,10,'l')+pa(d,'a th')+tx(ox+65,162,t,'c s')+tx(ox+130,76,'V','r s')+tx(ox+72,16,'I','s');
FIGS["4.2.4|S4"]=sv(450,170,
 iv(10,'resistor: straight line','M20 130L110 30')+iv(160,'filament lamp: flattens','M170 130Q230 90 245 80Q260 70 290 30'.replace('Q230 90 245 80Q260 70','Q215 100 225 80Q240 55'))+iv(310,'diode: current one way','M320 80H380Q395 70 410 20'),
 'Current-voltage graphs');
FIGS["4.3.1|C1"]=compSheet();
FIGS["4.5.6|C1"]=sv(420,170,
 rc(120,40,150,90,'fl')+rc(150,60,90,50,'l',0,'style="fill:var(--bg)"')+
 rep(6,i=>ln(110,52+i*13,130,56+i*13))+rep(3,i=>ln(260,64+i*14,280,68+i*14))+
 tx(40,92,'primary','c s')+tx(40,106,'Np turns','c s')+tx(380,92,'secondary','c s')+tx(380,106,'Ns turns','c s')+tx(195,150,'a.c. in: changing field in the iron core','c s')+tx(195,26,'Vp ÷ Vs = Np ÷ Ns','c b ac'),'Transformer');

/* data/figs5.js */
/* Chapters 5 and 6 drawings */
FIGS["5.2.2|S3"]=sv(420,190,
 rc(60,20,300,8,'fa')+rc(60,160,300,8,'ft')+tx(50,28,'+','r')+tx(50,168,'−','r')+
 pa('M30 94Q200 94 340 130','a th')+tx(350,134,'α: small, to −','s')+pa('M30 94Q150 94 330 50','t th')+tx(340,54,'β: large, to +','s')+ar(30,94,350,94,'l','d')+tx(350,92,'γ: none','s'),'Deflection in an electric field');
FIGS["5.2.4|C1"]=sv(340,190,
 axes(40,160,280,140,'time','count rate or N')+pa('M40 30Q80 90 110 105T190 130T270 145T320 150','a th')+
 [[40,30],[110,95],[180,128],[250,143]].map(p=>ci(p[0],p[1],3,'fx')).join('')+
 ln(40,95,110,95,'q d')+ln(110,95,110,160,'q d')+ln(110,128,180,128,'q d')+ln(180,128,180,160,'q d')+tx(30,34,'N₀','r s')+tx(30,98,'N₀/2','r s')+tx(30,132,'N₀/4','r s')+
 tx(110,174,'1 half-life','c s')+tx(180,174,'2','c s')+tx(250,60,'half-life: time for half','c s')+tx(250,74,'the nuclei to decay','c s'),'Radioactive decay curve');
FIGS["6.1.1|C2"]=sv(300,190,
 ci(150,95,16,'fa')+'<ellipse class="q d" cx="150" cy="95" rx="70" ry="70" fill="none"/>'+
 gr(ci(220,95,7,'ft')+gr(ci(234,95,2.5,'fx'),'f-spin','transform-origin:220px 95px;animation-duration:2.5s'),'f-spin','transform-origin:150px 95px;animation-duration:12s')+
 tx(150,12,'Earth orbits the Sun in about 365 days','c s')+tx(150,178,'Moon orbits the Earth in about one month','c s'),'Orbits of the Earth and the Moon');
FIGS["6.1.2 A|C1"]=sv(520,140,
 ci(24,70,22,'fa')+tx(24,112,'Sun','c s')+
 [['Mer',3,70],['Ven',5,100],['Ear',5,130],['Mar',4,160],['Jup',14,215],['Sat',12,280],['Ura',8,345],['Nep',8,405]].map(p=>ci(p[2]+30,70,p[1],p[1]>6?'fl':'ft')+tx(p[2]+30,110,p[0],'c s')).join('')+
 tx(120,30,'small rocky planets','c s')+tx(340,30,'large gas giants','c s')+tx(260,134,'not to scale','c cap'),'Solar System order');
FIGS["6.2.2|S3"]=sv(540,200,
 rc(10,70,70,30,'fl',6)+tx(45,90,'nebula','c s')+ar(80,85,100,85,'l')+rc(100,70,70,30,'fl',6)+tx(135,90,'protostar','c s')+ar(170,85,190,85,'l')+rc(190,70,80,30,'fl',6)+tx(230,86,'main','c s')+tx(230,97,'sequence star','c s')+
 ar(270,80,300,40,'a')+rc(300,20,80,30,'fl',6)+tx(340,40,'red giant','c s')+ar(380,35,400,35,'l')+rc(400,20,80,30,'fl',6)+tx(440,40,'white dwarf','c s')+tx(290,14,'medium mass','s')+
 ar(270,90,300,140,'a')+rc(300,125,80,30,'fl',6)+tx(340,141,'red supergiant','c s')+ar(380,140,400,140,'l')+rc(400,125,60,30,'fl',6)+tx(430,141,'supernova','c s')+ar(445,155,445,175,'l')+tx(445,190,'neutron star or black hole','c s')+tx(290,174,'large mass','s'),'Life cycle of a star');

/* data/figs6.js */
/* Redrawn drawings (replace the first versions). Every label was placed to avoid overlaps. */
const dim=(x1,y,x2,t,c='t')=>ar(x1,y,x2,y,c)+ar(x2,y,x1,y,c)+(t?tx((x1+x2)/2,y-5,t,'c s'):'');
const big=(x,y,s,sz)=>'<text class="b" x="'+x+'" y="'+y+'" style="font-size:'+sz+'px">'+s+'</text>';
FIGS["1.1 A|C1"]=sv(300,175,
 rc(20,100,200,22,'fl')+rep(21,i=>ln(20+i*10,100,20+i*10,100+(i%2?7:12)))+[0,2,4,6,8,10].map(i=>tx(20+i*20,138,i,'c s')).join('')+tx(232,138,'cm','s')+
 rc(20,64,100,24,'fa')+tx(70,80,'object','c')+dim(20,52,120,'')+tx(70,44,'5.0 cm','c cap')+tx(120,162,'eye perpendicular to the scale','c s')+
 rc(250,20,26,130,'l',4)+rc(251,72,24,77,'fl')+pa('M251 72Q263 78 275 72','l')+rep(9,i=>ln(250,30+i*14,258,30+i*14))+
 tx(240,38,'read bottom','r s')+tx(240,50,'of meniscus','r s')+ar(236,56,248,70,'a')+tx(263,168,'cm³','c s'),'Ruler and measuring cylinder readings');
FIGS["1.1 A|C2"]=sv(380,175,
 rc(70,6,160,6,'fx')+
 ci(110,110,9,'fl','style="opacity:.8"')+ln(150,12,110,110,'l d')+tx(98,132,'A','c b')+
 ci(190,110,9,'fl','style="opacity:.8"')+ln(150,12,190,110,'l d')+tx(202,132,'B','c b')+
 pa('M112 124Q150 142 188 124','q d','marker-end="url(#ahQ)"')+
 gr(ln(150,12,150,112)+ci(150,118,10,'fa'),'f-pen','transform-origin:150px 12px')+
 ln(150,12,150,150,'q d')+tx(158,160,'vertical marker','s')+
 tx(240,60,'one oscillation:','s')+tx(240,74,'A to B and back to A','s')+tx(240,100,'T = time for n swings','s ac')+tx(240,113,'÷ n','s ac'),'Pendulum swinging between A and B, with vertical marker');
FIGS["1.1 B|S7"]=sv(360,170,
 ar(40,140,118,140,'t')+ar(40,140,40,36,'t')+ln(118,140,118,36,'l d')+ln(40,36,118,36,'l d')+ar(40,140,118,36,'a','th')+
 tx(79,160,'3.0 N east','c s')+tx(32,86,'4.0 N','r s')+tx(32,98,'north','r s')+tx(128,92,'R = 5.0 N','cr')+
 tx(200,60,'draw to scale, close the','s')+tx(200,74,'parallelogram, measure R','s'),'Vector addition by parallelogram');
FIGS["1.2 B|C4"]=sv(450,150,
 axes(20,130,120,110,'time','distance')+ln(20,70,130,70,'a th')+tx(75,60,'at rest','c s')+
 axes(165,130,120,110,'time','distance')+ln(165,130,265,40,'a th')+tx(245,100,'constant','c s')+tx(245,112,'speed','c s')+
 axes(310,130,120,110,'time','distance')+pa('M310 130Q370 125 425 30','a th')+tx(318,56,'speeding up','s')+tx(318,68,'gradient rises','s'),'Distance-time graph shapes');
FIGS["1.2 B|S10"]=sv(320,170,
 axes(30,140,270,120,'time / s','speed / m/s')+pa('M30 140L100 50L190 50L270 140Z','fl')+pa('M30 140L100 50L190 50L270 140','a th')+
 tx(36,62,'gradient','s')+tx(36,74,'= a','s ac')+tx(145,112,'area = distance','c')+tx(145,44,'constant speed','c s')+tx(255,70,'slowing','c s'),'Speed-time graph with gradient and area');
FIGS["1.2 C|C8"]=sv(300,165,
 [0,1,2,3].map(t=>ci(60,12+14*t*t,5,'fq')+tx(76,16+14*t*t,'t = '+t+' s','s')).join('')+
 ar(140,10,140,150,'a')+tx(160,80,'gaps get bigger:','s')+tx(160,94,'speed rises','s')+tx(160,130,'g = 9.8 m/s²','b ac')+
 gr(ci(60,12,7,'fa'),'f-fall'),'Falling ball strobe picture');
FIGS["1.2 C|S13"]=sv(460,175,
 ci(40,70,10,'fq')+ar(40,82,40,122,'a')+tx(48,112,'W','cr')+tx(40,28,'start','c s')+tx(40,146,'W only','c s')+
 ci(120,70,10,'fq')+ar(120,82,120,122,'a')+ar(120,58,120,38,'t')+tx(128,112,'W','cr')+tx(128,46,'drag','s')+tx(120,146,'W > drag','c s')+
 ci(200,70,10,'fq')+ar(200,82,200,122,'a')+ar(200,58,200,18,'t')+tx(208,112,'W','cr')+tx(208,30,'drag','s')+tx(200,146,'W = drag','c s')+tx(200,160,'terminal velocity','c s')+
 axes(270,150,170,125,'time','speed')+pa((()=>{let d='M270 150';for(let i=1;i<=40;i++){const t=i/40;d+='L'+(270+166*t).toFixed(1)+' '+(150-108*(1-Math.exp(-4.2*t))).toFixed(1);}return d;})(),'a th')+ln(270,42,440,42,'q d')+tx(436,34,'terminal velocity','r s'),'Terminal velocity forces and graph');
FIGS["1.5.1 A|C2"]=sv(480,190,
 rc(30,8,80,6,'fx')+pa('M70 14V30L58 38L82 52L58 66L82 80L58 94L82 108L70 116V124','l')+rc(50,124,40,26,'fa',3)+tx(70,142,'load','c s')+ar(125,44,125,124,'t')+tx(133,88,'extension','s')+
 axes(230,160,230,140,'load / N','extension')+pa('M230 160L350 70','a th')+pa('M350 70Q372 52 410 42','a d')+ci(350,70,4,'fx')+ln(350,74,350,118,'q d')+tx(350,130,'limit of proportionality','c s')+tx(245,66,'straight line:','s')+tx(245,78,'F ∝ x (spring)','s'),'Spring and load-extension graph');
FIGS["1.5.2|C2"]=sv(460,184,
 ci(40,70,15,'l')+ci(40,70,3,'fa')+rc(40,62,150,16,'fx',8,'style="opacity:.9"')+ar(180,20,180,60,'a')+tx(190,36,'F','cr')+dim(40,100,180,'')+tx(110,118,'d (perpendicular distance)','c s')+tx(110,150,'moment = F × d','c b ac')+
 ln(250,100,430,100,'l th')+pa('M340 100L330 122H350Z','fl')+rc(254,86,16,14,'fa',3)+rc(380,80,22,20,'ft',3)+ar(262,62,262,85,'a')+ar(391,30,391,79,'a')+tx(272,72,'F₁','cr')+tx(401,50,'F₂','cr')+
 dim(261,138,340,'')+dim(340,138,391,'')+tx(300,152,'d₁','c s')+tx(366,152,'d₂','c s')+tx(340,174,'F₁d₁ = F₂d₂','c b ac'),'Moments');
FIGS["1.7.1|C2"]=sv(450,170,
 [0,1,2].map(k=>{const x0=10+k*150,t=k/2,cx=x0+5+80*t,cy=30+80*t-8;
  return ln(x0+5,30,x0+85,110,'l th')+ln(x0,110,x0+90,110,'q')+ci(cx,cy,7,'fa')+tx(x0+45,20,['top','middle','bottom'][k],'c s')+
   rc(x0+100,110-70*(1-t),14,70*(1-t),'fq')+rc(x0+118,110-70*t,14,70*t,'fa')+tx(x0+107,124,'GPE','c s')+tx(x0+125,136,'KE','c s');}).join('')+
 tx(225,162,'GPE → KE going down; KE → GPE going up; some energy becomes thermal','c s'),'Energy stores on a slope');
FIGS["1.7.3|C3"]=sv(440,160,
 pa('M20 60H140C190 60 190 24 240 24H400V48H240C190 48 190 84 140 84C190 84 190 100 240 100H400V136H240C190 136 190 120 140 120H20Z','fl')+
 tx(80,94,'input 100 J','c')+tx(320,40,'useful output 40 J','c')+tx(320,122,'wasted 60 J (thermal)','c')+tx(220,12,'efficiency = 40%','c b ac'),'Sankey diagram');
FIGS["1.8|C3"]=sv(400,190,
 rc(30,20,100,150,'l',3)+rc(31,40,98,129,'fl')+
 ar(40,60,60,60,'a')+ar(40,100,80,100,'a')+ar(40,140,110,140,'a')+tx(150,64,'small p','s')+tx(150,104,'bigger p','s')+tx(150,144,'largest p','s')+
 tx(290,70,'p increases','c')+tx(290,86,'with depth h','c')+tx(290,126,'Δp = ρgh','c b ac'),'Pressure in a liquid');
FIGS["2.1.1|C2"]=sv(460,150,
 tx(40,60,'solid','c b')+tx(230,60,'liquid','c b')+tx(420,60,'gas','c b')+
 ar(80,44,190,44,'a')+tx(135,36,'melting','c s')+ar(190,76,80,76,'t')+tx(135,92,'freezing','c s')+
 ar(270,44,380,44,'a')+tx(325,36,'boiling','c s')+ar(380,76,270,76,'t')+tx(325,92,'condensing','c s')+
 pa('M40 90Q230 150 410 92','q d','marker-end="url(#ahQ)"')+tx(230,138,'sublimation: solid to gas, no liquid stage','c s'),'Changes of state');
FIGS["2.1.2|C5"]=sv(340,175,
 ci(170,82,14,'fl')+tx(170,86,'grain','c s')+
 [0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4+0.3,r=68;const x=170+r*Math.cos(a),y=82+r*0.8*Math.sin(a);
  return ci(x,y,3.5,'fq f-j'+(1+i%3))+ar(E(x+(170-x)*0.12),E(y+(82-y)*0.12),E(x+(170-x)*0.5),E(y+(82-y)*0.5),'q','d');}).join('')+
 tx(170,168,'a visible smoke grain is pushed by unseen fast molecules','c s'),'Brownian motion');
FIGS["2.2.3|C1"]=sv(340,190,
 axes(40,160,280,140,'time','temperature')+pa('M40 150L90 110L140 110L190 60L250 60L300 34','a th')+
 tx(88,134,'solid','s')+tx(115,100,'melting','c s')+tx(162,100,'liquid','s')+tx(220,50,'boiling','c s')+tx(285,58,'gas','s')+
 tx(316,128,'flat parts: temperature constant,','r s')+tx(316,140,'energy breaks the bonds','r s')+tx(115,174,'solid + liquid','c s')+tx(220,174,'liquid + gas','c s'),'Heating curve');
FIGS["2.3.2|C2"]=sv(320,195,
 rc(60,40,200,120,'l',6)+rc(61,60,198,99,'fl')+rc(140,160,40,8,'fa')+
 ar(160,148,160,86,'a')+pa('M160 86Q160 66 120 66Q82 66 82 104V124Q82 152 130 152','t','marker-end="url(#ahT)"')+pa('M160 86Q160 66 200 66Q238 66 238 104V124Q238 152 190 152','t','marker-end="url(#ahT)"')+
 tx(160,30,'hot liquid: less dense, rises','c s')+tx(160,186,'cooler liquid: denser, sinks','c s'),'Convection current');
FIGS["2.3.3|C3"]=sv(460,160,
 rc(20,100,170,14,'l',0,'style="fill:#111"')+ar(30,30,90,98,'a')+ar(150,98,170,40,'q','d')+tx(105,134,'black: good absorber, good emitter','c s')+tx(60,64,'in','s')+tx(168,80,'out','s')+
 rc(250,100,170,14,'l',0,'style="fill:#fff"')+ar(260,30,320,98,'a')+ar(320,98,380,30,'a')+tx(335,134,'white: good reflector, poor emitter','c s'),'Radiation and surface colour');
FIGS["2.3.4|C1"]=sv(420,210,
 pa('M110 24V170Q110 192 132 192H228Q250 192 250 170V24','l th')+pa('M128 24V166Q128 176 138 176H222Q232 176 232 166V24','q th')+rc(129,60,102,115,'fl')+rc(136,6,88,18,'fx',3)+
 ar(268,16,226,16,'l')+tx(274,14,'stopper stops','s')+tx(274,26,'convection and','s')+tx(274,38,'evaporation','s')+
 ln(250,80,266,80)+tx(272,78,'silvered walls','s')+tx(272,90,'reflect radiation','s')+
 ln(240,130,266,130)+tx(272,128,'vacuum gap: no','s')+tx(272,140,'conduction or convection','s')+
 tx(100,112,'hot liquid','r s')+ar(102,108,128,108,'q'),'Vacuum flask');
FIGS["3.1 A|C3"]=sv(340,170,
 ln(10,85,330,85,'q d')+pa(sine(20,320,85,40,100),'a th')+
 ar(45,85,45,48,'t')+tx(50,80,'A','b')+tx(45,40,'crest','c s')+tx(95,146,'trough','c s')+
 dim(45,24,145,'')+tx(95,16,'wavelength λ','c s')+tx(22,100,'rest line','s'),'Transverse wave labels');
FIGS["3.1 A|C6"]=sv(380,150,
 rep(28,i=>{const x=20+i*12+8*Math.sin(i*Math.PI/7);return ln(E(x),40,E(x),80,'t');})+
 tx(104,30,'compression','c s')+tx(272,30,'compression','c s')+tx(188,100,'rarefaction','c s')+ar(20,122,350,122,'a')+tx(190,142,'wave travels; particles move to and fro along the same line','c s'),'Longitudinal wave');
FIGS["3.1 B|C7"]=sv(460,190,
 ln(20,150,160,150,'l th')+ln(90,60,90,150,'q d')+ar(30,80,88,148,'a')+ar(92,148,150,80,'a')+tx(74,112,'i','b')+tx(106,112,'r','b')+tx(90,52,'normal','c s')+tx(90,172,'reflection: i = r','c s')+
 ln(290,30,290,150,'q d')+rep(5,i=>ln(200+i*18,40,200+i*18,140))+rep(5,i=>ln(300+i*10,40,300+i*10,140))+ar(190,166,250,166,'a')+tx(240,24,'deep','c s')+tx(340,24,'shallow','c s')+tx(340,172,'refraction: waves slow down,','c s')+tx(340,185,'λ shorter, f unchanged','c s'),'Reflection and refraction of waves');
FIGS["3.1 B|S9"]=sv(460,175,
 rep(5,i=>ln(30+i*14,10,30+i*14,150))+ln(110,10,110,70,'l th')+ln(110,100,110,150,'l th')+[18,32,46,60].map(r=>pa('M110 '+(85-r)+'A'+r+' '+r+' 0 0 1 110 '+(85+r),'q')).join('')+tx(110,168,'gap ≈ λ: much spreading','c s')+
 rep(5,i=>ln(250+i*14,10,250+i*14,150))+ln(350,10,350,50,'l th')+ln(350,120,350,150,'l th')+rep(4,i=>ln(366+i*14,52,366+i*14,118,'q'))+rep(4,i=>pa('M'+(366+i*14)+' 52Q'+(362+i*14)+' 46 '+(358+i*14)+' 42','q')+pa('M'+(366+i*14)+' 118Q'+(362+i*14)+' 124 '+(358+i*14)+' 128','q'))+tx(360,168,'wide gap: little spreading','c s'),'Diffraction at gaps');
FIGS["3.2.1|C2"]=sv(340,182,
 ln(170,10,170,160,'l th')+rep(8,i=>ln(170,14+i*18,180,26+i*18))+
 ci(70,85,6,'fa')+tx(70,106,'object','c s')+ci(270,85,6,'ft','style="opacity:.6"')+tx(270,106,'image','c s')+
 ar(70,85,168,50,'a')+ar(170,50,72,15,'a')+ln(170,50,270,85,'a d')+ar(70,85,168,120,'a')+ar(170,120,72,155,'a')+ln(170,120,270,85,'a d')+
 tx(170,176,'image is the same distance behind the mirror: virtual','c s'),'Plane mirror image');
FIGS["3.2.2|C3"]=sv(380,190,
 rc(60,70,180,50,'fl')+ln(110,40,110,110,'q d')+ln(140,80,140,160,'q d')+
 ar(30,10,110,70,'a')+ar(110,70,140,120,'a')+ar(140,120,200,165,'a')+tx(98,52,'i','b')+tx(113,106,'r','b')+tx(30,100,'air','s')+tx(190,98,'glass','s')+
 tx(250,40,'bends toward','s')+tx(250,52,'the normal in glass','s')+tx(206,176,'emergent ray','s'),'Refraction in a glass block');
FIGS["3.2.2|C5"]=sv(520,182,
 [70,260,440].map(px=>ln(px-70,90,px+70,90,'l th')+ln(px,40,px,150,'q d')+tx(px-66,78,'air','s')+tx(px-66,108,'glass','s')).join('')+
 ar(35,150,68,92,'a')+ar(72,90,130,40,'a')+tx(70,170,'i < c: ray refracts out','c s')+
 ar(205,150,258,92,'a')+ar(262,90,328,90,'a')+tx(260,170,'i = c: along the surface','c s')+
 ar(380,150,438,92,'a')+ar(442,92,500,150,'a')+tx(440,170,'i > c: total internal refl.','c s'),'Critical angle and total internal reflection');
FIGS["3.2.2|S9"]=sv(440,135,
 rc(10,30,420,70,'fl',0,'style="stroke:none"')+ln(10,30,430,30,'l th')+ln(10,100,430,100,'l th')+
 pa('M10 66L70 100L130 30L190 100L250 30L310 100L370 30L430 66','a th')+tx(220,20,'glass fibre: the ray reflects at each wall','c s')+tx(220,124,'total internal reflection at every bounce','c s'),'Optical fibre');
FIGS["3.2.3|C3"]=sv(380,195,
 ln(10,90,370,90,'l')+pa('M200 20Q216 90 200 160Q184 90 200 20','fl')+[80,140,260,320].map(x=>ci(x,90,3,'fx')).join('')+
 tx(80,80,'2F','c s')+tx(140,80,'F','c s')+tx(260,80,'F','c s')+tx(320,80,'2F','c s')+
 ar(40,90,40,50,'t')+tx(40,106,'object','c s')+ar(296,90,296,114,'t')+tx(296,134,'image','c s')+
 ln(40,50,200,50,'a')+ar(200,50,296,114,'a')+ar(40,50,296,114,'q')+tx(190,186,'object beyond 2F: real, inverted, smaller image','c s'),'Ray diagram, converging lens');
FIGS["3.2.3|C1"]=sv(430,155,
 ln(10,75,200,75,'l')+pa('M100 15Q114 75 100 135Q86 75 100 15','fl')+ln(10,45,100,45,'a')+ln(10,75,100,75,'a')+ln(10,105,100,105,'a')+
 ln(100,45,170,75,'a')+ln(100,105,170,75,'a')+ar(170,75,200,89,'a')+ar(170,75,200,61,'a')+ci(170,75,3,'fx')+tx(170,96,'F','c s')+tx(100,150,'converging','c s')+
 ln(220,75,420,75,'l')+pa('M308 15Q324 75 308 135M332 15Q316 75 332 135M308 15H332M308 135H332','l')+ln(230,45,320,45,'a')+ln(230,75,320,75,'a')+ln(230,105,320,105,'a')+
 ar(320,45,390,17,'a')+ar(320,105,390,133,'a')+ln(320,45,250,75,'a d')+ln(320,105,250,75,'a d')+ci(250,75,3,'fx')+tx(250,96,'F','c s')+tx(320,150,'diverging','c s'),'Converging and diverging lenses');
FIGS["3.2.4|C1"]=sv(440,165,
 pa('M130 130L170 30L210 130Z','fl')+ar(20,110,152,85,'l')+ln(152,85,192,85,'l')+
 ['#B03A4E','#E07B39','#E8D44D','#5DAA5D','#3B7DD8','#8A4FD0'].map((c,i)=>'<line x1="192" y1="85" x2="330" y2="'+(100+i*10)+'" stroke="'+c+'" stroke-width="2.4"/>').join('')+
 tx(20,76,'white light','s')+tx(338,104,'red bends least','s')+tx(338,152,'violet bends most','s')+tx(170,152,'dispersion','c cap'),'Dispersion in a prism');
FIGS["3.3 A|C1"]=sv(560,135,
 ['radio waves','microwaves','infrared','visible','ultraviolet','X-rays','gamma rays'].map((n,i)=>rc(10+i*76,34,76,34,'l',0,'style="fill:'+['#26465A','#285369','#549B97','url(#spec)','#4A4455','#6a4a6a','#B03A4E'][i]+'"')+tx(48+i*76,55,n,'c s')).join('')+
 '<defs><linearGradient id="spec"><stop offset="0" stop-color="#B03A4E"/><stop offset=".25" stop-color="#E8D44D"/><stop offset=".5" stop-color="#5DAA5D"/><stop offset=".75" stop-color="#3B7DD8"/><stop offset="1" stop-color="#8A4FD0"/></linearGradient></defs>'+
 tx(286,84,'red to violet','c s')+ar(540,22,10,22,'t')+tx(275,14,'longer wavelength','c s')+ar(10,106,540,106,'a')+tx(275,126,'higher frequency, more energy','c s'),'Electromagnetic spectrum');
FIGS["3.4 A|S10"]=sv(420,150,
 pa('M10 50H34L52 28V112L34 90H10Z','fl')+rep(31,i=>rep(5,j=>ci(E(70+i*11+9*Math.sin(i*0.5)),34+j*18,2.2,'fq')))+
 tx(139,18,'compression','c s')+tx(277,18,'compression','c s')+tx(208,126,'rarefaction','c s')+tx(346,126,'rarefaction','c s')+ar(70,142,400,142,'a'),'Sound wave in air');
FIGS["3.4 B|C7"]=sv(480,150,
 pa(sine(10,110,36,24,50),'a th')+tx(60,76,'loud: large amplitude','c s')+pa(sine(10,110,104,8,50),'a th')+tx(60,134,'quiet: small amplitude','c s')+
 pa(sine(260,380,36,16,60),'t th')+tx(320,76,'low pitch: low f','c s')+pa(sine(260,380,104,16,20),'t th')+tx(320,142,'high pitch: high f','c s'),'Amplitude and frequency');
FIGS["4.1 A|C1"]=sv(450,165,
 magnet(20,20)+magnet(180,20)+ar(128,31,148,31,'l')+ar(172,31,152,31,'l')+tx(150,62,'N–S: attract','c s')+
 magnet(20,90)+magnet(180,90,true)+ar(148,101,128,101,'a')+ar(152,101,172,101,'a')+tx(150,132,'S–S: repel','c s')+tx(310,50,'unlike poles attract','s')+tx(310,64,'like poles repel','s'),'Magnet poles');
FIGS["4.1 B|C6"]=sv(340,205,
 [28,52,76].map(h=>{const a=E(h*1.1),yt=E(96-1.05*h),yb=E(104+1.05*h);return '<path class="t" d="M110 96C'+(110-a)+' '+E(96-h*1.4)+' '+(210+a)+' '+E(96-h*1.4)+' 210 96"/><path class="t" d="M110 104C'+(110-a)+' '+E(104+h*1.4)+' '+(210+a)+' '+E(104+h*1.4)+' 210 104"/>'+ar(155,yt,165,yt,'t')+ar(155,yb,165,yb,'t');}).join('')+
 rc(110,88,50,24,'fa')+rc(160,88,50,24,'ft')+tx(135,105,'N','c')+tx(185,105,'S','c')+tx(170,200,'field lines leave N and enter S','c s'),'Field around a bar magnet');
FIGS["4.2.1|C2"]=sv(560,135,
 ci(60,50,14,'fa')+tx(60,56,'+','c b')+ci(120,50,14,'fa')+tx(120,56,'+','c b')+ar(44,50,22,50,'l')+ar(136,50,158,50,'l')+tx(90,96,'repel','c s')+
 ci(250,50,14,'ft')+tx(250,56,'−','c b')+ci(310,50,14,'ft')+tx(310,56,'−','c b')+ar(234,50,212,50,'l')+ar(326,50,348,50,'l')+tx(280,96,'repel','c s')+
 ci(440,50,14,'fa')+tx(440,56,'+','c b')+ci(500,50,14,'ft')+tx(500,56,'−','c b')+ar(396,50,424,50,'l')+ar(544,50,516,50,'l')+tx(470,96,'attract','c s')+
 tx(280,124,'friction moves electrons only; the rod gains electrons and becomes negative','c s'),'Forces between charges');
FIGS["4.3.2|C1"]=sv(480,175,
 pa('M106 30H20V130H60M80 130H140M160 130H200V30H114','l')+ln(106,22,106,38)+ln(114,26,114,34,'l th')+tx(110,16,'cell','c s')+lamp(70,130)+lamp(150,130)+ar(20,64,20,92,'a')+tx(28,82,'I','s')+ar(200,92,200,64,'a')+tx(186,82,'I','s')+tx(110,162,'series: same I; V adds up','c s')+
 pa('M358 30H280V130H450V30H372','l')+ln(358,22,358,38)+ln(372,26,372,34,'l th')+tx(365,16,'cell','c s')+ln(320,30,320,70)+ln(320,90,320,130)+lamp(320,80)+ln(410,30,410,70)+ln(410,90,410,130)+lamp(410,80)+
 ar(280,60,280,90,'a')+tx(288,78,'I','s')+ar(320,42,320,60,'a')+tx(328,56,'I₁','s')+ar(410,42,410,60,'a')+tx(418,56,'I₂','s')+tx(365,162,'parallel: I = I₁ + I₂; same V','c s'),'Series and parallel circuits');
FIGS["4.3.3|S2"]=sv(420,195,
 pa('M60 20H150V40M150 80V110M150 150V170H60V99M60 88V20','l')+ln(50,88,70,88)+ln(54,99,66,99,'l th')+rc(140,40,20,40,'l',0,'style="fill:var(--bg)"')+rc(140,110,20,40,'l',0,'style="fill:var(--bg)"')+
 ln(150,95,260,95)+ci(150,95,3,'fx')+tx(172,64,'R₁','s')+tx(172,134,'R₂','s')+tx(40,60,'Vin','r s')+tx(266,99,'Vout (across R₂)','s')+tx(210,188,'Vout = Vin × R₂ ÷ (R₁ + R₂)','c s ac'),'Potential divider');
FIGS["4.4|C2"]=sv(380,205,
 rc(100,20,180,130,'fl',14)+rc(120,36,30,60,'l',0,'style="fill:#6b4a2a"')+rc(175,36,30,60,'l',0,'style="fill:#3B7DD8"')+rc(230,36,30,60,'l',0,'style="fill:#5DAA5D"')+
 tx(135,112,'live','c s')+tx(190,112,'neutral','c s')+tx(245,112,'earth','c s')+rc(124,66,22,12,'fa')+tx(190,132,'red block: fuse in the live wire','c s')+
 tx(190,174,'brown: live    blue: neutral','c s')+tx(190,190,'green and yellow: earth','c s'),'Mains plug');
FIGS["4.5.1|C2"]=sv(380,175,
 rep(6,i=>pa('M'+(180+i*14)+' 70a7 20 0 0 1 0 40'))+pa('M180 70H80V73')+pa('M180 110H80V117')+ci(80,95,22,'l')+tx(80,100,'G','c')+
 gr(rc(290,76,40,24,'fa')+rc(330,76,40,24,'ft'),'f-bl')+tx(190,148,'moving magnet: the meter deflects','c s')+tx(190,164,'magnet stopped: no e.m.f.','c s'),'Electromagnetic induction');
FIGS["4.5.2|S1"]=sv(480,170,
 rc(10,40,36,60,'fa')+rc(134,40,36,60,'ft')+tx(28,76,'N','c')+tx(152,76,'S','c')+rc(70,55,40,30,'a th',0,'style="fill:none"')+tx(90,120,'rotating coil','c s')+
 axes(230,85,230,60,'time','e.m.f.')+pa(sine(230,460,85,45,125),'t th')+tx(350,142,'e.m.f. is 0 when the coil is vertical,','c s')+tx(350,156,'maximum when it is horizontal','c s'),'a.c. generator');
FIGS["4.5.3|C1"]=sv(470,175,
 ci(90,75,8,'l')+tx(90,79,'×','c s')+[24,44,64].map(r=>'<circle class="t" cx="90" cy="75" r="'+r+'" fill="none"/>'+ar(86,75-r,96,75-r,'t')).join('')+tx(90,152,'current into the page:','c s')+tx(90,166,'field is clockwise','c s')+
 rep(8,i=>pa('M'+(250+i*15)+' 55a7 25 0 0 1 0 50'))+ar(245,80,370,80,'t','d')+pa('M375 80C420 80 420 20 305 20C190 20 190 80 235 80','t','marker-end="url(#ahT)"')+pa('M375 80C420 80 420 140 305 140C190 140 190 80 235 80','t','marker-end="url(#ahT)"')+tx(305,168,'solenoid: field like a bar magnet','c s'),'Magnetic fields of a current');
FIGS["4.5.4|C1"]=sv(480,185,
 rc(20,50,30,70,'fa')+rc(150,50,30,70,'ft')+tx(35,90,'N','c')+tx(165,90,'S','c')+ar(54,70,146,70,'t','d')+ar(54,102,146,102,'t','d')+ci(100,86,7,'l')+tx(100,90,'×','c s')+ar(100,96,100,138,'a')+tx(110,134,'force','s')+tx(100,160,'current into the page','c s')+
 tx(330,16,"Fleming's left-hand rule",'c s')+ar(330,120,330,44,'a')+tx(338,50,'Force (thumb)','s')+ar(330,120,420,120,'t')+tx(338,112,'B field (first finger)','s')+ar(330,120,290,152,'q')+tx(290,168,'I current (second finger)','s'),'Force on a current-carrying wire');
FIGS["4.5.5|S2"]=sv(380,195,
 rc(10,40,40,70,'fa')+rc(260,40,40,70,'ft')+tx(30,80,'N','c')+tx(280,80,'S','c')+ar(54,75,256,75,'q','d')+rc(100,60,110,30,'a th',0,'style="fill:none"')+ar(100,60,100,30,'t')+tx(92,40,'up','r s')+ar(210,90,210,120,'t')+tx(218,114,'down','s')+
 ci(155,150,10,'l')+ln(145,150,165,150)+tx(155,176,'split-ring commutator reverses the current','c s')+tx(155,190,'every half turn: the coil keeps turning','c s'),'Electric motor');
FIGS["5.1.1|C1"]=sv(300,214,
 ci(150,100,10,'fa')+'<circle class="q d" cx="150" cy="100" r="55" fill="none"/><circle class="q d" cx="150" cy="100" r="90" fill="none"/>'+
 gr(ci(205,100,5,'ft'),'f-spin','transform-origin:150px 100px;animation-duration:5s')+gr(ci(240,100,5,'ft'),'f-spin','transform-origin:150px 100px;animation-duration:9s;animation-direction:reverse')+
 tx(150,208,'nucleus, orbiting electrons','c s'),'Nuclear model of the atom');
FIGS["5.1.1|S3"]=sv(440,205,
 rc(200,20,10,150,'fl')+tx(205,14,'gold foil','c s')+
 ar(20,40,200,40,'q')+ar(210,40,420,40,'q')+ar(20,65,200,65,'q')+ar(210,65,420,65,'q')+ar(20,90,200,90,'q')+ar(210,90,400,104,'q')+
 ar(20,115,202,115,'a')+ar(208,117,320,170,'a')+ar(20,140,202,140,'a')+ar(202,142,150,178,'a')+ci(205,115,3,'fx')+ci(205,140,3,'fx')+
 tx(225,30,'most pass straight through','s')+tx(300,150,'few large deflections','s')+tx(150,196,'very few bounce back','c s'),'Alpha scattering');
FIGS["5.1.2|C4"]=sv(330,130,
 big(120,50,'A',24)+big(120,94,'Z',24)+big(150,84,'X',40)+tx(100,46,'nucleon number','r s')+tx(100,90,'proton number','r s')+tx(186,46,'= protons + neutrons','s')+tx(186,90,'= protons','s')+tx(150,122,'X = chemical symbol','c s'),'Nuclide notation');
FIGS["5.2.2|C2"]=sv(480,200,
 [[40,'α','paper','stopped by paper',140],[96,'β','aluminium','stopped by thin aluminium',240],[152,'γ','thick lead','reduced, not stopped',340]].map(r=>ci(30,r[0],7,'fa')+ar(42,r[0],r[4]-6,r[0],'q')+tx(48,r[0]-20,r[1]+': '+r[3],'s')+rc(r[4],r[0]-14,r[1]==='γ'?22:8,28,'fx')+tx(r[4]+4,r[0]+28,r[2],'c s')).join('')+ar(364,152,455,152,'q','d'),'Penetration of radiation');
FIGS["6.1.1|C1"]=sv(320,185,
 ar(20,70,100,70,'a')+ar(20,95,100,95,'a')+ar(20,120,100,120,'a')+tx(56,56,'Sunlight','c s')+
 ci(170,95,40,'fl')+'<path d="M170 55A40 40 0 0 1 170 135Z" style="fill:rgba(0,0,0,.5)"/>'+ln(148,145,192,45,'l th')+tx(196,40,'N','s')+tx(124,152,'day','c s')+tx(216,152,'night','c s')+
 tx(216,52,'axis tilt 23.5°','s')+tx(170,172,'rotates once in 24 h','c s'),'Earth rotation and day and night');
FIGS["6.1.2 A|S7"]=sv(400,175,
 '<ellipse class="q" cx="200" cy="85" rx="150" ry="60" fill="none"/>'+ci(62,85,13,'fa')+tx(62,89,'Sun','c s')+
 ci(110,37,5,'fx')+ar(118,34,160,27,'a','th')+tx(110,16,'near the Sun: fastest','c s')+
 ci(340,106,5,'fx')+ar(340,112,336,132,'a')+tx(340,148,'far: slowest','c s')+tx(200,168,'the Sun is at one focus of the ellipse','c s'),'Elliptical orbit');
FIGS["6.2.3|C2"]=sv(440,145,
 '<defs><linearGradient id="spec2"><stop offset="0" stop-color="#8A4FD0"/><stop offset=".25" stop-color="#3B7DD8"/><stop offset=".5" stop-color="#5DAA5D"/><stop offset=".75" stop-color="#E8D44D"/><stop offset="1" stop-color="#B03A4E"/></linearGradient></defs>'+
 rc(50,20,360,26,'l',0,'style="fill:url(#spec2)"')+rc(50,70,360,26,'l',0,'style="fill:url(#spec2)"')+
 [130,215,300].map(x=>ln(x,20,x,46,'l th')).join('')+[160,245,330].map(x=>ln(x,70,x,96,'l th')).join('')+
 tx(10,38,'lab','s')+tx(10,88,'galaxy','s')+ar(215,58,245,58,'a')+tx(230,118,'lines shift to longer λ (towards red): redshift','c s')+tx(230,134,'the galaxy is moving away from us','c s'),'Redshift of spectral lines');
FIGS["6.2.3|S9"]=sv(340,208,
 axes(40,160,280,140,'distance d','speed v')+ln(40,160,300,40,'a th')+[[100,132],[150,109],[210,81],[260,58]].map(p=>ci(p[0],p[1],3,'fx')).join('')+
 tx(120,50,'v = H₀d','c b ac')+tx(120,68,'gradient = H₀','c s')+tx(180,200,'farther galaxies recede faster','c s'),'Hubble relation');

/* data/figs7.js */
/* Round 4: chapters 1 and 2 redrawn, plus new graphs. Loaded after figs6.js, so these entries replace older ones. */
const cl=(x1,y1,x2,y2,col,w=2.4)=>{const a=Math.atan2(y2-y1,x2-x1),h=8,s=Math.PI/7;const p=t=>E(x2-h*Math.cos(a+t))+' '+E(y2-h*Math.sin(a+t));
 return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/><polygon points="'+x2+' '+y2+' '+p(s)+' '+p(-s)+'" fill="'+col+'"/>';};
const Pp=(cx,cy,r,f)=>E(cx+r*Math.sin(f))+' '+E(cy-r*Math.cos(f));
const band=(cx,cy,r1,r2,th)=>'M'+Pp(cx,cy,r2,0)+'A'+r2+' '+r2+' 0 0 1 '+Pp(cx,cy,r2,th)+'L'+Pp(cx,cy,r1,th)+'A'+r1+' '+r1+' 0 0 0 '+Pp(cx,cy,r1,0)+'Z';
const crossx=(x,y,s=4,c='l')=>ln(x-s,y-s,x+s,y+s,c)+ln(x-s,y+s,x+s,y-s,c);
const dotc=(x,y,r=5,c='l')=>ci(x,y,r,c)+ci(x,y,1.8,'fx');
const gax=(ox,oy,w,h,xl,yl)=>ar(ox,oy,ox+w,oy,'l')+ar(ox,oy,ox,oy-h,'l')+tx(ox+w,oy+16,xl,'r s')+tx(ox-4,oy-h-6,yl,'s');
const curve=(f,x0,x1,st=4)=>{let d='';for(let x=x0;x<=x1;x+=st){d+=(d?'L':'M')+E(x)+' '+E(f(x));}return d;};

/* 1.1 A|C1 ruler and measuring cylinder, with a clear meniscus */
FIGS["1.1 A|C1"]=sv(340,185,
 rc(20,100,200,22,'fl')+rep(21,i=>ln(20+i*10,100,20+i*10,100+(i%2?7:12)))+[0,2,4,6,8,10].map(i=>tx(20+i*20,138,i,'c s')).join('')+tx(232,138,'cm','s')+
 rc(20,64,100,24,'fa')+tx(70,80,'object','c')+dim(20,52,120,'')+tx(70,44,'5.0 cm','c cap')+tx(120,162,'eye perpendicular to the scale','c s')+
 rc(262,14,44,140,'l',4)+pa('M263 72Q284 96 305 72V152H263Z','fl')+pa('M263 72Q284 96 305 72','a th')+rep(9,i=>ln(262,28+i*14,271,28+i*14))+
 ln(238,84,306,84,'q d')+tx(236,44,'eye level with the','r s')+tx(236,56,'bottom of the curve','r s')+ar(240,60,276,82,'a')+tx(284,172,'cm³','c s'),'Ruler and measuring cylinder readings');

/* 1.4|C2 density by displacement, with curved water surfaces */
FIGS["1.4|C2"]=sv(340,190,
 rc(20,40,40,110,'l',3)+pa('M21 100Q40 112 59 100V148H21Z','fl')+pa('M21 100Q40 112 59 100','a')+tx(40,28,'V₁','c')+tx(40,168,'water','c s')+
 rc(110,40,40,110,'l',3)+pa('M111 82Q130 94 149 82V148H111Z','fl')+pa('M111 82Q130 94 149 82','a')+ci(130,130,12,'fa')+tx(130,28,'V₂','c')+tx(130,168,'object in','c s')+
 ar(70,125,102,125,'q')+tx(210,70,'volume of object','s')+tx(210,86,'V = V₂ − V₁','b ac')+
 rc(200,128,70,10,'fx')+rc(220,112,30,16,'fa',3)+tx(235,156,'mass on balance','c s')+tx(235,180,'ρ = m ÷ V','b ac'),'Density measurement by displacement');

/* 1.2 B new graphs */
FIGS["1.2 B|C6"]=sv(320,185,
 gax(40,150,260,130,'time / s','distance / m')+ln(40,150,260,40,'a th')+
 ln(110,150,110,110,'q d')+ln(110,110,200,110,'q d')+ln(200,110,200,65,'q d')+ln(110,110,200,65,'a')+
 tx(150,125,'Δt','c s')+tx(212,92,'Δd','s')+tx(80,56,'speed = gradient','s ac')+tx(80,70,'= Δd ÷ Δt','s ac'),'Distance-time graph: speed is the gradient');
FIGS["1.2 B|S11"]=sv(320,185,
 gax(40,150,260,130,'time / s','speed / m/s')+ln(40,130,260,50,'a th')+
 ln(100,150,100,108,'q d')+ln(100,108,200,108,'q d')+ln(200,108,200,72,'q d')+
 tx(150,122,'Δt','c s')+tx(212,92,'Δv','s')+tx(60,40,'acceleration = gradient','s ac')+tx(60,54,'a = Δv ÷ Δt','s ac')+tx(32,134,'u','r s'),'Speed-time graph: acceleration is the gradient');

/* 1.5.1 A|S9 spring constant, 1.5.1 B|S11 F = ma graphs */
FIGS["1.5.1 A|S9"]=sv(350,190,
 gax(40,155,260,135,'extension x','force F')+ln(40,155,190,45,'a th')+pa('M190 45Q210 32 240 26','a d')+
 ln(100,155,100,111,'q d')+ln(100,111,150,111,'q d')+ln(150,111,150,75,'q d')+tx(125,126,'Δx','c s')+tx(160,98,'ΔF','s')+
 tx(60,40,'k = ΔF ÷ Δx','s ac')+tx(60,54,'gradient = k','s ac')+tx(236,56,'beyond the limit','s')+tx(236,68,'of proportionality','s'),'Force-extension graph: gradient is the spring constant');
FIGS["1.5.1 B|S11"]=sv(480,185,
 gax(40,150,180,125,'force F','acceleration a')+ln(40,150,200,50,'a th')+tx(60,40,'a is proportional to F','s ac')+tx(60,54,'(mass constant)','s')+
 gax(280,150,180,125,'mass m','acceleration a')+pa(curve(x=>150-3600/(x-280+20),300,450),'t th')+tx(330,40,'a falls as m rises','s ac')+tx(330,54,'(force constant)','s'),'Acceleration against force and mass');

/* 1.5.3|C2 centre of gravity of a lamina, in three steps */
(()=>{const P=[[-70,-60],[60,-70],[90,20],[30,70],[-60,50],[-90,-10]],A=[-60,-45],B=[55,-55];
 let a2=0,gx=0,gy=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],c=p[0]*q[1]-q[0]*p[1];a2+=c;gx+=(p[0]+q[0])*c;gy+=(p[1]+q[1])*c;}
 const G=[gx/(3*a2),gy/(3*a2)],poly=P.map(p=>p.join(',')).join(' ');
 const hang=(H,id,old)=>{const th=90-Math.atan2(G[1]-H[1],G[0]-H[0])*180/Math.PI,r=th*Math.PI/180,rx=H[0]*Math.cos(r)-H[1]*Math.sin(r),ry=H[0]*Math.sin(r)+H[1]*Math.cos(r),px=120,py=44,tx_=px-rx,ty_=py-ry;
  const ext=p=>[E(H[0]+(G[0]-H[0])*1.9),E(H[1]+(G[1]-H[1])*1.9)];
  const line=(Q,c)=>'<line x1="'+Q[0]+'" y1="'+Q[1]+'" x2="'+E(Q[0]+(G[0]-Q[0])*2)+'" y2="'+E(Q[1]+(G[1]-Q[1])*2)+'" class="'+c+'" clip-path="url(#'+id+')"/>';
  return '<defs><clipPath id="'+id+'"><polygon points="'+poly+'"/></clipPath></defs>'+rc(80,20,80,8,'fx')+
   '<g transform="translate('+E(tx_)+' '+E(ty_)+') rotate('+E(th)+')"><polygon class="fl" points="'+poly+'"/>'+(old?line(old,'a')+'':'')+line(H,old?'t':'a')+ci(H[0],H[1],3.5,'fx')+'</g>'+
   ln(px,28,px,py+150,'q d')+ci(px,py+150,5,'fx');};
 const s1=sv(240,235,hang(A,'cpA')+tx(120,14,'Step 1','c b ac')+tx(120,226,'hang from hole A; mark the plumb line','c s'),'Step 1: hang the lamina from hole A');
 const s2=sv(240,235,hang(B,'cpB',A)+tx(120,14,'Step 2','c b ac')+tx(120,226,'hang from hole B; mark a second line','c s'),'Step 2: hang the lamina from hole B');
 const L=(H,c)=>'<line x1="'+H[0]+'" y1="'+H[1]+'" x2="'+E(H[0]+(G[0]-H[0])*2)+'" y2="'+E(H[1]+(G[1]-H[1])*2)+'" class="'+c+'" clip-path="url(#cpC)"/>';
 const s3=sv(240,235,'<defs><clipPath id="cpC"><polygon points="'+poly+'"/></clipPath></defs><g transform="translate(120 112)"><polygon class="fl" points="'+poly+'"/>'+L(A,'a')+L(B,'t')+ci(A[0],A[1],3,'fx')+ci(B[0],B[1],3,'fx')+ci(G[0],G[1],5,'fx')+'</g>'+
  tx(120,14,'Step 3','c b ac')+tx(120,206,'the lines cross at the centre of gravity','c s')+tx(120,222,'(C of G); the lamina balances there','c s')+ar(196,50,E(120+G[0]+7),E(112+G[1]-5),'a')+tx(200,46,'C of G','s ac'),'Step 3: the lines cross at the centre of gravity');
 FIGS["1.5.3|C2"]=s1+s2+s3;})();

/* 1.7.1|C2 energy on a slope, with a graph that has labelled axes */
FIGS["1.7.1|C2"]=sv(250,170,
 ln(20,30,230,130,'l th')+ln(10,130,240,130,'q')+
 [[0.08,'top'],[0.5,'middle'],[0.92,'bottom']].map(a=>{const x=20+210*a[0],y=30+100*a[0];return ci(x,y-8,7,'fa')+(a[0]>.6?tx(x-8,y-34,a[1],'r s'):tx(x+12,y-18,a[1],'s'));}).join('')+
 tx(125,158,'GPE falls, KE rises, going down','c s'),'A ball rolling down a slope')+
 sv(340,200,
 gax(40,160,270,140,'distance down the slope','energy')+ln(40,40,270,160,'a th')+ln(40,160,270,40,'t th')+ln(40,28,274,28,'q d')+
 tx(278,154,'GPE','s cr')+tx(280,44,'KE','s ac')+tx(280,26,'total','s')+tx(156,192,'total energy stays constant (no friction)','c s'),'Graph of GPE and KE against distance');

/* 2.1.1|C1 states of matter: every particle stays inside its box */
FIGS["2.1.1|C1"]=sv(500,165,
 rc(10,25,140,100,'l',4)+rep(20,i=>ci(28+(i%5)*26,47+Math.floor(i/5)*22,5,'fq f-j'+(1+i%3)))+tx(80,144,'solid: fixed, regular, close','c s')+
 rc(180,25,140,100,'l',4)+[[196,50],[222,44],[248,52],[274,46],[300,54],[205,76],[232,70],[259,78],[287,72],[198,102],[226,98],[254,104],[282,98],[305,106]].map((p,i)=>ci(p[0],p[1],5,'fq f-j'+(1+i%3))).join('')+tx(250,144,'liquid: close, random, slide','c s')+
 rc(350,25,140,100,'l',4)+[[372,48],[430,44],[468,70],[398,92],[450,108],[366,106]].map((p,i)=>ci(p[0],p[1],5,'fq f-j'+(1+i%3))).join('')+tx(420,144,'gas: far apart, fast','c s'),'Particles in solid, liquid and gas');

/* 2.1.2|C5 Brownian motion: unbalanced forces on the grain */
FIGS["2.1.2|C5"]=sv(360,205,
 ci(160,95,20,'fl')+tx(160,64,'smoke grain','c s')+
 [[70,48,142,82,'long'],[48,100,138,96,'long'],[70,150,141,110,'mid'],[262,52,182,80,'short'],[258,148,181,112,'short']].map(a=>ci(a[0],a[1],4,'fq f-j'+(1+a[0]%3))+cl(a[0]+(a[2]-a[0])*.12,a[1]+(a[3]-a[1])*.12,a[2],a[3],'#A2CEC5',a[4]==='long'?3.4:a[4]==='mid'?2.6:1.6)).join('')+
 cl(160,95,238,104,'#B03A4E',4)+tx(246,108,'net force','s cr')+
 tx(16,26,'many fast hits from the left','s')+tx(344,26,'few hits from the right','r s')+tx(180,194,'the hits do not balance, so the grain is pushed to the right','c s'),'Brownian motion: unbalanced forces on a smoke grain');

/* 2.1.3|S3 pV = constant: reciprocal graph made clear */
FIGS["2.1.3|S3"]=sv(330,205,
 gax(40,160,270,140,'V','p')+pa(curve(x=>160-4800/(x-40+10),66,300,3),'a th')+
 ci(70,160-4800/40,4,'fx')+ci(130,160-4800/100,4,'fx')+
 ln(70,160,70,160-4800/40,'q d')+ln(40,160-4800/40,70,160-4800/40,'q d')+ln(130,160,130,160-4800/100,'q d')+ln(40,160-4800/100,130,160-4800/100,'q d')+
 tx(76,46,'p₁, V₁','s')+tx(136,108,'p₂, V₂','s')+tx(200,60,'p × V = constant','b ac')+tx(200,76,'V doubles, p halves','s')+tx(165,196,'p against V: a curve that never touches the axes','c s'),'Pressure against volume')+
 sv(300,205,
 gax(40,160,240,140,'1 / V','p')+ln(40,160,260,40,'a th')+ci(40,160,3.5,'fx')+tx(32,170,'0','r s')+ci(150,100,4,'fx')+ln(150,160,150,100,'q d')+ln(40,100,150,100,'q d')+
 tx(60,40,'p is proportional to 1 / V','s ac')+tx(150,196,'p against 1 / V: a straight line through the origin','c s'),'Pressure against the reciprocal of volume');

/* 2.2.1|C2 bimetallic strips: same starting line, brass bends to the outside */
FIGS["2.2.1|C2"]=(()=>{const Ro=190,th=0.84,cx=330,cy=60+Ro;
 return sv(500,175,
 ln(10,60,490,60,'q d')+
 rc(20,44,16,52,'fx')+rc(36,60,150,12,'fa')+rc(36,72,150,12,'fl')+tx(36,36,'cold: straight','s')+tx(192,70,'brass','s')+tx(192,83,'iron','s')+
 rc(314,44,16,52,'fx')+'<path class="fl" d="'+band(cx,cy,Ro-24,Ro-12,th)+'"/><path class="fa" d="'+band(cx,cy,Ro-12,Ro,th)+'"/>'+
 '<rect class="q d" x="330" y="60" width="150" height="24" fill="none"/>'+tx(320,36,'hot: bends','s')+tx(480,52,'old position','r s')+
 tx(250,160,'brass expands more than iron, so the strip bends with brass on the outside','c s'),'Bimetallic strip, cold and hot');})();

/* 2.2.2|S3 heating graph for specific heat capacity */
FIGS["2.2.2|S3"]=sv(330,200,
 gax(40,155,260,135,'energy supplied E / J','temperature θ / °C')+ln(40,130,260,50,'a th')+ln(60,155,60,122,'q d')+
 ln(100,115,200,115,'q d')+ln(200,115,200,85,'q d')+tx(150,129,'ΔE','c s')+tx(212,104,'Δθ','s')+
 tx(60,40,'gradient = Δθ ÷ ΔE = 1 ÷ (m c)','s ac')+tx(150,192,'steeper line: less mass or smaller c','c s'),'Temperature against energy supplied');

/* 2.2.3|S7 evaporation and surface area */
FIGS["2.2.3|S7"]=sv(400,185,
 pa('M20 90H160V100Q160 120 140 120H40Q20 120 20 100Z','l')+pa('M24 98H156V104Q156 116 140 116H40Q24 116 24 104Z','fl')+
 [34,62,90,118,146].map((x,i)=>cl(x,86,x+4,48,'#A2CEC5',2.2)).join('')+tx(90,138,'wide dish: large surface area','c s')+tx(90,152,'fast evaporation','c s')+
 pa('M290 30V100Q290 120 300 120H320Q330 120 330 100V30','l')+pa('M293 74H327V100Q327 117 320 117H300Q293 117 293 100Z','fl')+
 cl(310,70,312,46,'#A2CEC5',2.2)+tx(310,138,'narrow tube: small area','c s')+tx(310,152,'slow evaporation','c s')+tx(200,176,'same volume of liquid, same temperature','c s'),'Evaporation and surface area');

/* 2.3.3|C3 radiation and surface colour; arrows match the key */
FIGS["2.3.3|C3"]=sv(500,215,
 rc(20,100,190,14,'l',0,'style="fill:#111"')+cl(40,30,80,100,'#B03A4E')+cl(100,30,130,100,'#B03A4E')+
 cl(60,100,50,52,'#A2CEC5',2)+cl(110,100,106,52,'#A2CEC5',2)+cl(160,100,162,52,'#A2CEC5',2)+cl(190,100,200,52,'#A2CEC5',2)+
 tx(115,134,'black: good absorber,','c s')+tx(115,147,'good emitter','c s')+
 rc(290,100,190,14,'l',0,'style="fill:#fff"')+cl(310,30,345,100,'#B03A4E')+cl(360,30,390,100,'#B03A4E')+
 cl(345,100,380,30,'#549B97')+cl(390,100,430,30,'#549B97')+cl(450,100,452,60,'#A2CEC5',2)+
 tx(385,134,'white: good reflector,','c s')+tx(385,147,'poor emitter','c s')+
 cl(20,190,50,190,'#B03A4E')+tx(56,194,'radiation arriving','s')+cl(190,190,220,190,'#A2CEC5')+tx(226,194,'radiation emitted','s')+cl(370,190,400,190,'#549B97')+tx(406,194,'reflected','s')+
 tx(250,18,'same radiation arrives at both surfaces','c s'),'Radiation and surface colour');

/* 2.3.3|S9 emission depends on surface area */
FIGS["2.3.3|S9"]=sv(440,218,
 rc(50,90,50,50,'fa')+[[75,90,75,50],[75,140,75,180],[50,115,12,115],[100,115,138,115]].map(a=>cl(a[0],a[1],a[2],a[3],'#A2CEC5',2.2)).join('')+tx(75,16,'small surface area','c s')+tx(75,194,'few arrows: low rate','c s')+
 rc(230,40,130,130,'fa')+[[255,40,255,8],[295,40,295,8],[335,40,335,8],[255,170,255,198],[295,170,295,198],[335,170,335,198],[230,65,196,65],[230,105,196,105],[230,145,196,145],[360,65,394,65],[360,105,394,105],[360,145,394,145]].map(a=>cl(a[0],a[1],a[2],a[3],'#A2CEC5',2.2)).join('')+tx(220,212,'large surface area: more arrows, higher rate','c s'),'Emission and surface area');

/* data/figs8.js */
/* Round 4: chapters 3 to 6 redrawn, plus new graphs. */
/* 1.8|S4 pressure against depth */
FIGS["1.8|S4"]=sv(320,200,
 gax(40,155,250,135,'depth h','pressure change Δp')+ln(40,155,250,45,'a th')+ci(40,155,3.5,'fx')+
 tx(60,40,'Δp = ρ g h','b ac')+tx(60,56,'straight line from 0','s')+tx(60,68,'double depth, double p','s')+tx(160,192,'denser liquid (larger ρ): steeper line','c s'),'Pressure against depth');

/* 3.1 A|C4 wave speed graph */
FIGS["3.1 A|C4"]=sv(320,200,
 gax(40,155,250,135,'1 ÷ wavelength','frequency f')+ln(40,155,250,45,'a th')+ci(40,155,3.5,'fx')+
 tx(60,40,'v = f λ','b ac')+tx(60,56,'gradient = wave speed v','s')+tx(160,192,'f is proportional to 1 ÷ λ at constant speed','c s'),'Frequency against 1 over wavelength');

/* 3.2.3|C1 converging and diverging lenses, drawn apart */
FIGS["3.2.3|C1"]=sv(330,165,
 ln(10,80,320,80,'l')+pa('M150 18Q172 80 150 142Q128 80 150 18Z','fl')+ci(70,80,3,'fx')+ci(230,80,3,'fx')+tx(70,98,'F','c s')+tx(230,98,'F','c s')+
 ln(10,40,150,40,'a')+ln(10,120,150,120,'a')+ln(10,80,150,80,'a')+ln(150,40,230,80,'a')+ar(230,80,300,115,'a')+ln(150,120,230,80,'a')+ar(230,80,300,45,'a')+ar(150,80,320,80,'a')+
 tx(165,158,'converging lens: parallel rays meet at F','c s'),'Converging lens')+
 sv(330,175,
 ln(10,85,320,85,'l')+pa('M136 20Q150 85 136 150H164Q150 85 164 20Z','fl')+ci(70,85,3,'fx')+ci(230,85,3,'fx')+tx(70,103,'F','c s')+tx(230,103,'F','c s')+
 ln(10,55,150,55,'a')+ln(10,115,150,115,'a')+ln(10,85,150,85,'a')+ar(150,55,280,6,'a')+ar(150,115,280,164,'a')+ar(150,85,320,85,'a')+
 ln(150,55,70,85,'q d')+ln(150,115,70,85,'q d')+tx(165,172,'diverging lens: rays spread out and seem to come from F','c s'),'Diverging lens');

/* 3.2.4|C1 dispersion with arrows on every colour */
FIGS["3.2.4|C1"]=(()=>{const C=[['#B03A4E','red'],['#E07B39','orange'],['#E8D44D','yellow'],['#5DAA5D','green'],['#3B7DD8','blue'],['#8A4FD0','violet']];
 return sv(460,200,
 pa('M150 150L190 30L230 150Z','fl')+cl(20,118,166,95,'#E2E3D5',3)+ln(166,95,213,95,'l')+
 C.map((c,i)=>cl(213,95,395,96+i*17,c[0],2.4)+tx(402,100+i*17,c[1],'s')).join('')+
 tx(20,104,'white light','s')+tx(230,190,'red bends least, violet bends most: dispersion','c s'),'Dispersion in a prism');})();

/* 4.2.4|S4 current-voltage graphs, each through the origin */
(()=>{const ax=t=>ar(15,100,215,100,'l')+ar(115,185,115,15,'l')+tx(215,114,'V','r s')+tx(122,24,'I','s')+tx(104,118,'0','r s')+ci(115,100,3,'fx');
 const g=(d,l1,l2)=>sv(230,210,ax()+pa(d,'a th')+tx(115,196,l1,'c s')+tx(115,208,l2,'c s'),l1);
 FIGS["4.2.4|S4"]=g('M35 155L195 45','resistor at constant temperature:','straight line through the origin')+
  g('M35 153C75 145 100 130 115 100C130 70 155 55 195 47','filament lamp: line bends over','(resistance rises with temperature)')+
  g('M35 100H150Q168 100 176 70Q182 46 190 20','diode: almost no reverse current,','sharp rise after about +0.7 V');})();

/* 4.3.3|S2 potential divider, voltmeter across R2 */
FIGS["4.3.3|S2"]=sv(430,215,
 pa('M60 20H150V40M150 80V110M150 150V170H60V99M60 88V20','l')+ln(50,88,70,88)+ln(54,99,66,99,'l th')+
 rc(140,40,20,40,'l',0,'style="fill:var(--bg)"')+rc(140,110,20,40,'l',0,'style="fill:var(--bg)"')+
 ln(150,95,240,95)+ln(240,95,240,120)+ci(240,137,17,'l')+tx(240,142,'V','c')+ln(240,154,240,170)+ln(150,170,240,170)+ci(150,95,3,'fx')+ci(150,170,3,'fx')+
 tx(172,64,'R₁','s')+tx(172,134,'R₂','s')+tx(40,60,'Vin','r s')+tx(266,126,'Vout is the','s')+tx(266,139,'voltmeter reading','s')+tx(266,152,'across R₂','s')+
 tx(215,200,'Vout = Vin × R₂ ÷ (R₁ + R₂)','c s ac'),'Potential divider');

/* 4.5.1|C2 electromagnetic induction: coil, magnet and galvanometer */
FIGS["4.5.1|C2"]=sv(400,200,
 rep(6,i=>pa('M'+(180+i*16)+' 67A9 28 0 0 1 '+(180+i*16)+' 123','l')+pa('M'+(180+i*16)+' 67A9 28 0 0 0 '+(180+i*16)+' 123','l','style="opacity:.3"'))+
 pa('M180 67V40H330V67','l')+pa('M260 123V150H330V123','l')+
 ci(330,95,28,'l')+rep(5,i=>{const a=(-60+i*30)*Math.PI/180;return ln(E(330+22*Math.sin(a)),E(118-22*Math.cos(a)-0),E(330+27*Math.sin(a)),E(118-27*Math.cos(a)));})+
 gr(ln(330,118,330,84,'a th'),'f-nd','transform-origin:330px 118px')+ci(330,118,3.5,'fx')+tx(330,170,'galvanometer','c s')+
 gr(rc(20,83,50,24,'fa')+rc(70,83,50,24,'ft')+tx(45,100,'N','c')+tx(95,100,'S','c'),'f-br')+
 ar(30,62,100,62,'t')+tx(66,52,'magnet moves in','c s')+tx(150,184,'moving magnet: the needle deflects','c s')+tx(150,196,'magnet at rest: no e.m.f.','c s'),'Electromagnetic induction');

/* 4.5.2|S1 a.c. generator with a rotating coil */
FIGS["4.5.2|S1"]=sv(520,210,
 rc(10,50,36,80,'fa')+tx(28,95,'N','c')+rc(200,50,36,80,'ft')+tx(218,95,'S','c')+
 ar(50,64,196,64,'q','d')+ar(50,116,196,116,'q','d')+
 gr(rc(83,52,80,76,'a th',0,'style="fill:rgba(176,58,78,.16)"'),'f-coil','transform-origin:123px 90px')+
 ln(123,36,123,148,'l')+pa('M92 38Q123 18 154 38','a','marker-end="url(#ahA)"')+tx(123,14,'coil rotates','c s')+
 rc(111,148,24,6,'fx')+rc(111,158,24,6,'fx')+tx(106,160,'slip rings','r s')+ln(135,151,180,151,'l th')+ln(135,161,180,161,'l th')+tx(186,150,'brushes: output','s')+tx(186,163,'to a lamp or meter','s')+
 ar(320,110,505,110,'l')+ar(320,175,320,38,'l')+pa(sine(320,500,110,46,120),'t th')+'<circle class="fx f-dot" r="4.5" cx="0" cy="0" style="offset-path:path(\''+sine(320,440,110,46,120)+'\')"/>'+tx(505,126,'time','r s')+tx(314,44,'e.m.f.','r s')+
 tx(405,16,'e.m.f. is zero when the coil is','c s')+tx(405,28,'at right angles to the field','c s')+tx(405,190,'largest when the coil','c s')+tx(405,202,'is parallel to the field','c s'),'a.c. generator');

/* 4.5.3|C1 magnetic fields of currents: wire into and out of the page, solenoid, coil cross-section */
FIGS["4.5.3|C1"]=sv(190,195,
 ci(95,85,9,'l')+crossx(95,85,4)+[24,44,64].map(r=>'<circle class="t" cx="95" cy="85" r="'+r+'" fill="none"/>'+ar(90,85-r,100,85-r,'t')+ar(100,85+r,90,85+r,'t')).join('')+
 tx(95,172,'current into the page (×):','c s')+tx(95,186,'field is clockwise','c s'),'Current into the page')+
 sv(190,195,
 ci(95,85,9,'l')+ci(95,85,2,'fx')+[24,44,64].map(r=>'<circle class="t" cx="95" cy="85" r="'+r+'" fill="none"/>'+ar(100,85-r,90,85-r,'t')+ar(90,85+r,100,85+r,'t')).join('')+
 tx(95,172,'current out of the page (•):','c s')+tx(95,186,'field is anticlockwise','c s'),'Current out of the page')+
 sv(340,195,
 pa(helix(128,95,7,14,6,30,1),'l')+pa('M128 125V150H172M184 150H226V125','l')+ln(172,141,172,159,'l')+ln(184,145,184,155,'l th')+
 ar(104,95,246,95,'t','d')+pa('M246 95C320 95 320 14 170 14C20 14 30 95 102 95','t','marker-end="url(#ahT)"')+pa('M246 95C320 95 320 176 170 176C20 176 30 95 102 95','t','marker-end="url(#ahT)"')+
 tx(256,86,'N','s cr')+tx(94,86,'S','r s cr')+tx(170,192,'solenoid: field like a bar magnet','c s'),'Solenoid')+
 sv(390,185,
 [60,95,130,165,200].map(x=>ci(x,38,9,'l')+ci(x,38,2,'fx')+ci(x,132,9,'l')+crossx(x,132,4)).join('')+
 ar(40,85,215,85,'t','d')+tx(226,42,'current out of the page','s')+tx(226,136,'current into the page','s')+tx(226,89,'field inside the coil','s')+
 tx(130,172,'cross-section of a coil: the field runs through it','c s'),'Cross-section of a coil');

/* 4.5.4|C1 force on a wire, and the left-hand rule */
FIGS["4.5.4|C1"]=sv(300,205,
 rc(10,55,36,80,'fa')+tx(28,100,'N','c')+rc(254,55,36,80,'ft')+tx(272,100,'S','c')+
 ar(52,78,248,78,'t','d')+ar(52,122,248,122,'t','d')+tx(150,68,'field B','c s')+
 ci(150,100,10,'l')+crossx(150,100,5)+ar(150,114,150,160,'a')+tx(160,154,'F','b cr')+tx(150,190,'current into the page: force is downwards','c s'),'Force on a wire in a magnetic field')+
 sv(310,225,
 tx(155,16,"Fleming's left-hand rule",'c s')+tx(155,30,'thuMb = Motion (force)','c s')+
 ar(150,150,150,62,'a')+tx(158,70,'F','b cr')+tx(172,70,'force (thuMb)','s')+
 ar(150,150,225,150,'t')+tx(230,146,'B','b ac')+tx(230,160,'field','s')+tx(230,172,'(first finger)','s')+
 ar(150,150,102,192,'q')+tx(94,190,'I','b ac r')+tx(8,214,'current (seCond finger)','s'),'Left-hand rule');

/* 4.5.5|S2 electric motor: end view and split-ring commutator */
FIGS["4.5.5|S2"]=sv(330,215,
 rc(10,60,36,90,'fa')+tx(28,108,'N','c')+rc(284,60,36,90,'ft')+tx(302,108,'S','c')+
 ar(52,76,278,76,'q','d')+ar(52,138,278,138,'q','d')+ln(110,107,220,107,'a th')+
 ci(110,107,10,'l')+ci(110,107,2,'fx')+ci(220,107,10,'l')+crossx(220,107,5)+
 ar(110,95,110,44,'a')+tx(120,54,'F','b cr')+ar(220,119,220,170,'a')+tx(230,164,'F','b cr')+
 tx(110,182,'current out of the page','c s')+tx(220,60,'current into the page','c s')+tx(165,206,'forces up and down turn the coil clockwise','c s'),'Motor: end view of the coil')+
 sv(300,215,
 pa('M134 71A30 30 0 0 1 134 129','a th')+pa('M126 129A30 30 0 0 1 126 71','t th')+rc(164,92,24,16,'fx')+rc(72,92,24,16,'fx')+
 pa('M188 100H240V170H150','l')+pa('M72 100H20V170H110','l')+ln(125,160,125,180)+ln(135,166,135,174,'l th')+
 tx(130,56,'split-ring commutator','c s')+tx(80,84,'brush','c s')+tx(180,84,'brush','c s')+
 tx(150,198,'the current changes direction every half turn,','c s')+tx(150,211,'so the coil keeps turning the same way','c s'),'Split-ring commutator');

/* 5.2.2|C2 penetration of radiation: labels kept apart */
FIGS["5.2.2|C2"]=sv(480,235,
 [[45,'α','paper','stopped by paper',140],[115,'β','aluminium','stopped by thin aluminium',240],[185,'γ','thick lead','reduced, not stopped',340]].map(r=>ci(30,r[0],7,'fa')+ar(42,r[0],r[4],r[0],'q')+tx(48,r[0]-20,r[1]+': '+r[3],'s')+rc(r[4],r[0]-14,r[1]==='γ'?22:8,28,'fx')+tx(r[4]+4,r[0]+30,r[2],'c s')).join('')+ar(364,185,455,185,'q','d'),'Penetration of radiation');

/* 5.2.2|S3 deflection: electric field and magnetic field (into and out of the page) */
(()=>{const mag=(into)=>{const sg=into?1:-1,xs=50,ys=95,marks=[];for(let i=0;i<6;i++)for(let j=0;j<4;j++){const x=80+i*40,y=40+j*38;marks.push(into?crossx(x,y,3,'l'):ci(x,y,2.4,'fx'));}
 const a0=Math.PI/180,al=0.2,be=1.4,Ra=1200,Rb=70;
 const aend=[E(xs+Ra*Math.sin(al)),E(ys-sg*Ra*(1-Math.cos(al)))],bend=[E(xs+Rb*Math.sin(be)),E(ys+sg*Rb*(1-Math.cos(be)))];
 return sv(480,195,rc(50,18,240,150,'l',6,'style="opacity:.5"')+marks.join('')+ci(20,95,6,'fx')+ln(26,95,xs,95,'q')+
  '<path class="a th" d="M'+xs+' '+ys+'A'+Ra+' '+Ra+' 0 0 '+(into?0:1)+' '+aend.join(' ')+'"/>'+
  '<path class="t th" d="M'+xs+' '+ys+'A'+Rb+' '+Rb+' 0 0 '+(into?1:0)+' '+bend.join(' ')+'"/>'+
  ln(xs,95,290,95,'q d')+ln(304,50,330,50,'a th')+tx(336,54,'α (+): small deflection','s')+ln(304,74,330,74,'t th')+tx(336,78,'β (−): large deflection','s')+ln(304,98,330,98,'q d')+tx(336,102,'γ: no deflection','s')+
  tx(155,188,into?'magnetic field into the page (×)':'magnetic field out of the page (•)','c s'),into?'Field into the page':'Field out of the page');};
 FIGS["5.2.2|S3"]=sv(560,200,
  rc(60,20,290,8,'fa')+rc(60,172,290,8,'ft')+tx(50,28,'+','r')+tx(50,180,'−','r')+ci(20,100,6,'fx')+ln(26,100,60,100,'q')+
  pa('M60 100Q205 100 350 124','a th')+pa('M60 100Q205 100 350 42','t th')+ln(60,100,350,100,'q d')+
  tx(358,40,'β: large deflection','s')+tx(358,52,'towards the + plate','s')+tx(358,96,'γ: no deflection','s')+tx(358,128,'α: small deflection','s')+tx(358,140,'towards the − plate','s')+tx(205,194,'electric field between charged plates','c s'),'Deflection in an electric field')+mag(true)+mag(false);})();

/* 6.1.2 A|S7 elliptical orbit: the Sun sits at a focus, inside the orbit */
FIGS["6.1.2 A|S7"]=sv(450,215,
 '<ellipse class="q" cx="200" cy="100" rx="150" ry="85" fill="none"/>'+ci(94,100,12,'fa')+tx(94,104,'Sun','c s')+
 ci(50,100,5,'fx')+cl(50,108,50,150,'#B03A4E',3)+tx(50,174,'nearest the Sun:','c s')+tx(50,186,'fastest','c s')+
 ci(350,100,5,'fx')+cl(350,92,350,62,'#B03A4E',2)+tx(362,88,'farthest:','s')+tx(362,100,'slowest','s')+
 tx(250,210,'the Sun is at one focus of the ellipse, not at the centre','c s'),'Elliptical orbit');

/* 6.2.2|S3 life cycle of a star drawn as pictures */
FIGS["6.2.2|S3"]=(()=>{const F=(c,x)=>'style="fill:'+c+(x||'')+'"';
 const burst=(x,y,r,n)=>{let d='';for(let i=0;i<n*2;i++){const a=Math.PI*i/n,q=i%2?r*.55:r;d+=(i?'L':'M')+E(x+q*Math.cos(a))+' '+E(y+q*Math.sin(a));}return pa(d+'Z','l',F('#B03A4E'));};
 const rays=(x,y,r)=>[0,45,90,135,180,225,270,315].map(a=>ln(E(x+(r+3)*Math.cos(a*Math.PI/180)),E(y+(r+3)*Math.sin(a*Math.PI/180)),E(x+(r+8)*Math.cos(a*Math.PI/180)),E(y+(r+8)*Math.sin(a*Math.PI/180)),'l')).join('');
 const nebula=ci(40,118,16,'l',F('#549B97',';opacity:.55'))+ci(56,130,14,'l',F('#A2CEC5',';opacity:.7'))+ci(30,138,12,'l',F('#285369',';opacity:.5'))+ci(52,108,10,'l',F('#549B97',';opacity:.4'));
 return sv(680,300,
 nebula+tx(44,170,'nebula','c s')+tx(44,182,'gas and dust','c sm')+
 ar(76,122,112,122,'l')+tx(94,114,'gravity','c sm')+
 ci(140,122,16,'l',F('#A2CEC5'))+ci(140,122,8,'l',F('#E2E3D5'))+tx(140,160,'protostar','c s')+tx(140,172,'gets hot and dense','c sm')+
 ar(164,122,200,122,'l')+tx(182,112,'fusion starts','c sm')+
 ci(236,122,20,'l',F('#E2E3D5'))+rays(236,122,20)+tx(236,164,'stable star','c s')+tx(236,176,'main sequence','c sm')+tx(236,188,'forces balance','c sm')+
 ar(258,108,330,62,'a')+tx(296,66,'similar mass','r s')+tx(296,78,'to the Sun','r s')+ar(258,138,330,196,'a')+tx(300,222,'much larger','r s')+tx(300,234,'mass','r s')+
 ci(372,60,26,'l',F('#B03A4E'))+tx(372,100,'red giant','c s')+ar(400,60,486,60,'l')+tx(442,52,'outer layers lost','c sm')+ci(520,60,8,'l',F('#E2E3D5'))+tx(520,84,'white dwarf','c s')+
 ci(372,210,36,'l',F('#B03A4E'))+ci(372,210,18,'l',F('#E2E3D5',';opacity:.35'))+tx(372,258,'red supergiant','c s')+ar(412,210,476,210,'l')+tx(444,202,'explodes','c sm')+burst(512,210,30,10)+tx(512,258,'supernova','c s')+
 ar(546,198,590,176,'l')+ci(612,168,5,'l',F('#549B97'))+tx(612,152,'neutron star','c s')+ar(546,222,590,244,'l')+ci(612,252,12,'l',F('#231F31'))+ci(612,252,17,'l','fill="none" style="opacity:.45"')+tx(612,282,'black hole','c s')
 ,'Life cycle of a star');})();

/* data/figs9.js */
/* Round 5: graph clean-up (dashed lines touch the graph, no unlabelled lines), more graphs, redrawn figures. */
const tri=(x1,y1,x2,y2)=>ln(x1,y1,x2,y1,'q d')+ln(x2,y1,x2,y2,'q d')+ci(x1,y1,3,'fx')+ci(x2,y2,3,'fx');

FIGS["1.2 B|C6"]=sv(320,185,
 gax(40,150,260,130,'time / s','distance / m')+ln(40,150,260,40,'a th')+tri(110,115,200,70)+
 tx(155,130,'Δt','c s')+tx(208,96,'Δd','s')+tx(70,56,'speed = gradient','s ac')+tx(70,70,'= Δd ÷ Δt','s ac'),'Distance-time graph: speed is the gradient');
FIGS["1.2 B|S11"]=sv(320,185,
 gax(40,150,260,130,'time / s','speed / m/s')+ln(40,130,260,50,'a th')+tri(95,110,205,70)+
 tx(150,124,'Δt','c s')+tx(213,94,'Δv','s')+tx(60,40,'acceleration = gradient','s ac')+tx(60,54,'a = Δv ÷ Δt','s ac')+tx(32,134,'u','r s'),'Speed-time graph: acceleration is the gradient');
FIGS["1.5.1 A|S9"]=sv(350,190,
 gax(40,155,260,135,'extension x','force F')+ln(40,155,190,45,'a th')+pa('M190 45Q210 32 240 26','a d')+tri(100,111,150,74)+
 tx(125,126,'Δx','c s')+tx(158,98,'ΔF','s')+tx(60,40,'k = ΔF ÷ Δx','s ac')+tx(60,54,'gradient = k','s ac')+tx(236,56,'beyond the limit','s')+tx(236,68,'of proportionality','s'),'Force-extension graph: gradient is the spring constant');
FIGS["2.2.2|S3"]=sv(330,200,
 gax(40,155,260,135,'energy supplied E / J','temperature θ / °C')+ln(40,130,260,50,'a th')+tri(100,108,200,72)+
 tx(150,122,'ΔE','c s')+tx(208,96,'Δθ','s')+tx(60,40,'gradient = Δθ ÷ ΔE = 1 ÷ (m c)','s ac')+tx(150,192,'steeper line: less mass or smaller c','c s'),'Temperature against energy supplied');

/* 1.5.1 A|C2 spring and load-extension graph */
FIGS["1.5.1 A|C2"]=sv(480,195,
 rc(30,8,80,6,'fx')+pa((()=>{let d='M70 14V30',n=20,h=86/n;for(let i=0;i<n;i++)d+='L'+(i%2?58:82)+' '+(30+h*(i+.5));return d+'L70 116V124';})(),'l')+rc(50,124,40,26,'fa',3)+tx(70,142,'load','c s')+ar(125,44,125,124,'t')+tx(133,88,'extension','s')+
 gax(230,160,230,140,'extension','load / N')+pa('M230 160L350 70','a th')+pa('M350 70Q372 52 410 42','a d')+ci(350,70,4,'fx')+ln(350,74,350,160,'q d')+
 tx(356,128,'limit of','s')+tx(356,140,'proportionality','s')+tx(240,28,'straight line:','s')+tx(240,40,'F is proportional to x','s'),'Spring and load-extension graph');

/* 1.2 B|C5 distance-time and speed-time graph shapes (a) to (d) */
(()=>{const P=(ox,oy,yl,d,lt,txt)=>gax(ox,oy,105,80,'time',yl)+pa(d,'a th')+tx(ox,oy+28,lt,'b ac')+tx(ox+26,oy+28,txt,'s');
 const row=(yl,ds,title)=>sv(560,160,tx(10,10,title,'s ac')+[0,1,2,3].map(i=>{const ox=24+i*135,oy=104;return P(ox,oy,yl,ds[i].d.replace(/OX/g,ox).replace(/OY/g,oy),['(a)','(b)','(c)','(d)'][i],ds[i].t);}).join(''),title);
 const f=(s)=>s;
 const dt=[{d:'',t:'at rest'},{d:'',t:'constant speed'},{d:'',t:'accelerating'},{d:'',t:'decelerating'}];
 const pd=(ox,oy)=>[ 'M'+(ox+4)+' '+(oy-40)+'H'+(ox+98), 'M'+(ox+4)+' '+(oy-6)+'L'+(ox+98)+' '+(oy-70), 'M'+(ox+4)+' '+(oy-6)+'Q'+(ox+62)+' '+(oy-8)+' '+(ox+98)+' '+(oy-70), 'M'+(ox+4)+' '+(oy-6)+'Q'+(ox+30)+' '+(oy-70)+' '+(ox+98)+' '+(oy-72)];
 const ps=(ox,oy)=>[ 'M'+(ox+4)+' '+(oy-9)+'H'+(ox+98), 'M'+(ox+4)+' '+(oy-40)+'H'+(ox+98), 'M'+(ox+4)+' '+(oy-8)+'L'+(ox+98)+' '+(oy-70), 'M'+(ox+4)+' '+(oy-70)+'L'+(ox+98)+' '+(oy-8)];
 const mk=(yl,fn,title)=>sv(560,160,tx(10,10,title,'s ac')+[0,1,2,3].map(i=>{const ox=24+i*135,oy=120;return gax(ox,oy,105,80,'time',yl)+pa(fn(ox,oy)[i],'a th')+tx(ox,oy+28,['(a)','(b)','(c)','(d)'][i],'b ac')+tx(ox+28,oy+28,dt[i].t,'s');}).join(''),title);
 FIGS["1.2 B|C5"]=mk('distance',pd,'Distance-time graphs')+mk('speed',ps,'Speed-time graphs');})();

/* 1.5.1 B|C3 resultant force: three separate drawings */
FIGS["1.5.1 B|C3"]=
 sv(240,130,rc(90,44,60,34,'fl',3)+ar(90,61,34,61,'a')+tx(60,48,'3 N','c s')+ar(150,61,226,61,'a')+tx(190,48,'5 N','c s')+tx(120,104,'opposite directions:','c s')+tx(120,118,'resultant 2 N to the right','c s'),'Opposite forces')+
 sv(240,130,rc(40,44,60,34,'fl',3)+ar(100,52,150,52,'a')+tx(125,42,'3 N','c s')+ar(100,70,226,70,'a')+tx(163,88,'5 N','c s')+tx(120,108,'same direction:','c s')+tx(120,122,'resultant 8 N to the right','c s'),'Forces in the same direction')+
 sv(240,130,rc(90,44,60,34,'fl',3)+ar(90,61,34,61,'a')+tx(60,48,'4 N','c s')+ar(150,61,206,61,'a')+tx(180,48,'4 N','c s')+tx(120,104,'equal and opposite:','c s')+tx(120,118,'resultant 0, balanced','c s'),'Balanced forces');

/* 2.3.4|C1 vacuum flask: the stopper fits the neck exactly */
FIGS["2.3.4|C1"]=sv(430,215,
 pa('M110 30V170Q110 192 132 192H228Q250 192 250 170V30','l th')+pa('M128 30V166Q128 176 138 176H222Q232 176 232 166V30','l th')+ln(110,30,128,30,'l th')+ln(232,30,250,30,'l th')+
 rc(129,66,102,109,'fl')+rc(128,30,104,28,'fx')+rc(114,14,132,16,'fx',4)+
 ar(300,22,248,22,'l')+tx(306,18,'stopper fits the','s')+tx(306,30,'neck, stops convection','s')+tx(306,42,'and evaporation','s')+
 ar(300,86,236,86,'l')+tx(306,84,'silvered walls','s')+tx(306,96,'reflect radiation','s')+
 ar(300,132,240,132,'l')+tx(306,130,'vacuum gap: no','s')+tx(306,142,'conduction or','s')+tx(306,154,'convection','s')+
 ar(80,110,126,110,'q')+tx(76,108,'hot liquid','r s'),'Vacuum flask');

/* 4.5.1|C2 induction: magnet enters the coil while the needle deflects */
FIGS["4.5.1|C2"]=sv(400,200,
 rep(6,i=>pa('M'+(180+i*16)+' 67A9 28 0 0 1 '+(180+i*16)+' 123','l')+pa('M'+(180+i*16)+' 67A9 28 0 0 0 '+(180+i*16)+' 123','l','style="opacity:.3"'))+
 pa('M180 67V40H330V67','l')+pa('M260 123V150H330V123','l')+ci(330,95,28,'l')+
 rep(5,i=>{const a=(-60+i*30)*Math.PI/180;return ln(E(330+22*Math.sin(a)),E(118-22*Math.cos(a)),E(330+27*Math.sin(a)),E(118-27*Math.cos(a)));})+
 gr(ln(330,118,330,84,'a th'),'f-nd','transform-origin:330px 118px')+ci(330,118,3.5,'fx')+tx(330,172,'galvanometer','c s')+
 gr(rc(20,83,50,24,'fa')+rc(70,83,50,24,'ft')+tx(45,100,'N','c')+tx(95,100,'S','c'),'f-br')+
 ar(30,62,100,62,'t')+tx(66,52,'magnet moves in','c s')+tx(150,184,'magnet moving: the needle deflects','c s')+tx(150,196,'magnet at rest: no e.m.f.','c s'),'Electromagnetic induction');

/* 5.2.2|S3 electric field: beta bends strongly (small radius), alpha only a little */
FIGS["5.2.2|S3"]=sv(560,200,
 rc(60,20,290,8,'fa')+rc(60,172,290,8,'ft')+tx(50,28,'+','r')+tx(50,180,'−','r')+
 ln(60,100,350,100,'q d')+pa('M60 100Q205 100 350 124','a th')+pa('M60 100Q170 100 236 32','t th')+ci(20,100,6,'fx')+ln(26,100,60,100,'q')+
 tx(244,46,'β: large deflection,','s')+tx(244,58,'small radius, to the + plate','s')+tx(358,96,'γ: no deflection','s')+tx(358,128,'α: small deflection','s')+tx(358,140,'towards the − plate','s')+tx(205,194,'electric field between charged plates','c s'),'Deflection in an electric field')+FIGS["5.2.2|S3"].split('</svg>').slice(1).join('</svg>');

/* 5.2.4|C1 decay curve: the points lie on the curve, the guides touch it */
FIGS["5.2.4|C1"]=(()=>{const y=n=>E(160-130*Math.pow(2,-n)),x=n=>40+70*n;
 return sv(350,200,
 gax(40,160,290,140,'time','count rate or N')+pa(curve(X=>160-130*Math.pow(2,-(X-40)/70),40,320,2),'a th')+
 [0,1,2,3].map(n=>ci(x(n),y(n),3.5,'fx')).join('')+
 ln(40,y(1),x(1),y(1),'q d')+ln(x(1),y(1),x(1),160,'q d')+ln(40,y(2),x(2),y(2),'q d')+ln(x(2),y(2),x(2),160,'q d')+
 tx(32,34,'N₀','r s')+tx(32,y(1)+4,'N₀ / 2','r s')+tx(32,y(2)+4,'N₀ / 4','r s')+tx(x(1),176,'1 half-life','c s')+tx(x(2),176,'2','c s')+tx(x(3),176,'3','c s')+
 tx(200,56,'half-life: time for half','s')+tx(200,70,'the nuclei to decay','s'),'Radioactive decay curve');})();

/* data/figs10.js */
/* round 5: hand rules, extra Paper 6 figures */
(()=>{
const hand=(title,sub)=>sv(300,200,
 ar(150,120,150,34,'t')+tx(156,40,'First finger: field (N to S)','s')+
 ar(150,120,250,160,'a')+tx(290,178,'Second finger: current','r s')+
 ar(150,120,60,160,'q')+tx(10,178,'Thumb: motion','s')+
 ci(150,120,4,'fx')+tx(150,14,title,'c s ac')+tx(150,196,sub,'c s'),title);
FIGS["4.5.1|S5"]=(FIGS["4.5.1|S5"]||'')+hand("Fleming's right-hand rule","generator: motion makes the current");
FIGS["4.5.3|C1"]=(FIGS["4.5.3|C1"]||'')+sv(300,170,
 ln(30,90,270,90,'l th')+ar(120,90,225,90,'a')+tx(232,84,'I (thumb)','s')+
 pa('M150 40A26 50 0 0 1 150 140','t th d')+pa('M150 140A26 50 0 0 1 150 44','t th','marker-end="url(#ahT)"')+tx(150,14,'Right-hand grip rule','c s ac')+tx(150,162,'fingers curl the way the field points','c s'),'Right-hand grip rule');
/* Paper 6 extra figures: measuring and apparatus */
globalThis.FIG_MEAS=sv(300,150,
 rc(40,60,220,26,'fl')+[0,1,2,3,4,5,6,7,8,9,10].map(i=>ln(50+i*20,60,50+i*20,i%5?72:80,'l')+(i%5?'':tx(50+i*20,98,String(i),'c s'))).join('')+
 ar(150,40,150,58,'a')+tx(150,34,'eye level, 90° to the scale','c s')+tx(150,130,'read the scale from directly above: avoids parallax error','c s'),'Reading a ruler without parallax error');
})();

/* data/figs11.js */
/* round 5: step-by-step diagrams for every "describe an experiment" point. ST(title, panels): numbered panels, each {c:[caption lines], d:(c,w)=>svg drawn in 0..w x 0..90} */
(()=>{
const ST=(title,ps,lab)=>{const n=ps.length,gap=8,pw=(584-(n-1)*gap)/n;let g=tx(8,13,title,'s ac');
 ps.forEach((p,i)=>{const x=8+i*(pw+gap);
  g+='<g transform="translate('+x+',22)">'+rc(0,0,pw,156,'l',12,'style="opacity:.4"')+ci(15,15,10,'fa')+tx(15,19,i+1,'c b')+
   '<g transform="translate(0,26)">'+p.d(pw/2,pw)+'</g>'+p.c.map((s,k)=>tx(pw/2,124+k*12,s,(n>3||p.c.some(q=>q.length>27))?'c sm':'c s')).join('')+'</g>';});
 return sv(600,196,g,lab||title);};
globalThis.STEPFIG=globalThis.STEPFIG||{};const add=(k,s)=>{STEPFIG[k]=(STEPFIG[k]||'')+s;};
const zig=(x,y0,y1,n,a)=>{let d='M'+x+' '+y0,h=(y1-y0)/n;for(let i=0;i<n;i++)d+='L'+(x+(i%2?-a:a))+' '+E(y0+h*(i+.5));return d+'L'+x+' '+y1;};
const flame=(x,y)=>pa('M'+x+' '+y+'q-5-7 0-13q2 4 5 5q2-5 0-11q8 8 5 18z','a');
const beaker=(x,y,w,h,lq)=>(lq?rc(x+2,y+h*(1-lq),w-4,h*lq-2,'fl'):'')+pa('M'+x+' '+y+'V'+(y+h)+'H'+(x+w)+'V'+y,'l');
const eye=(x,y)=>pa('M'+(x-10)+' '+y+'q10-9 20 0q-10 9-20 0','l')+ci(x,y,2.5,'fx');
const meter=(x,y,ang,r=22)=>pa('M'+(x-r)+' '+y+'A'+r+' '+r+' 0 0 1 '+(x+r)+' '+y+'Z','l')+ln(x,y,E(x+r*.85*Math.sin(ang)),E(y-r*.85*Math.cos(ang)),'a th')+ci(x,y,2.5,'fx');
const bal=(x,y)=>rc(x-26,y,52,8,'fl',3)+ln(x-18,y,x-18,y-4,'l');
const lamp=(x,y,on)=>ci(x,y,11,'l')+ln(x-7,y-7,x+7,y+7,'l')+ln(x-7,y+7,x+7,y-7,'l')+(on?[0,45,90,135,180,225,270,315].map(a=>ln(E(x+15*Math.cos(a*Math.PI/180)),E(y+15*Math.sin(a*Math.PI/180)),E(x+21*Math.cos(a*Math.PI/180)),E(y+21*Math.sin(a*Math.PI/180)),'q th')).join(''):'');
const person=(x,y)=>ci(x,y-14,5,'l')+ln(x,y-9,x,y+10,'l')+ln(x-8,y-2,x+8,y-2,'l')+ln(x,y+10,x-6,y+24,'l')+ln(x,y+10,x+6,y+24,'l');

/* 1.1 A C2: choose the timer by interval */
add("1.1 A|C2",ST("Measuring time intervals: choose the timer",[
 {c:["Long: minutes to hours","use a clock or watch"],d:(c)=>ci(c,44,34,'l')+ln(c,44,c,22,'l th')+ln(c,44,c+14,52,'a th')+ci(c,44,2.5,'fx')},
 {c:["Few seconds: stopwatch","reaction time 0.1 to 0.3 s"],d:(c)=>ci(c,50,30,'l')+rc(c-5,12,10,8,'fl')+ln(c,50,c+12,36,'a th')+ci(c,50,2.5,'fx')},
 {c:["Very short: light gates","and digital timer: no","reaction time error"],d:(c)=>ci(c,6,6,'fa')+ar(c,16,c,74,'a')+rc(c-26,28,52,4,'ft')+rc(c-26,58,52,4,'ft')+rc(c+44,34,40,22,'fl',3)+tx(c+64,49,'0.31 s','c s')+ln(c+26,30,c+44,40,'t')+ln(c+26,60,c+44,50,'t')}
],"Choosing a timer"));

/* 1.1 A C3: pendulum period */
add("1.1 A|C3",ST("Period of a pendulum",[
 {c:["Hang the bob. Put a marker","(fiducial pin) at the centre"],d:(c)=>ln(c-30,4,c+30,4,'l th')+ln(c,4,c,50,'l')+ci(c,57,7,'fa')+ln(c,66,c,88,'q th')},
 {c:["Pull the bob a small","distance to the side"],d:(c)=>ln(c-30,4,c+30,4,'l th')+ln(c,4,c-20,50,'l')+ci(c-20,57,7,'fa')+ln(c,4,c,52,'l d')+ln(c,66,c,88,'q th')},
 {c:["Release. Start the watch","as the bob passes the marker"],d:(c)=>ln(c-30,4,c+30,4,'l th')+ln(c,4,c,50,'l')+ci(c,57,7,'fa')+ar(c+12,44,c+24,44,'t')+ci(c+46,30,13,'l')+ln(c+46,30,c+52,22,'a th')+ci(c+46,30,2,'fx')},
 {c:["Count 10 swings, T = t ÷ 10","Repeat and take the mean"],d:(c)=>ln(c-30,4,c+30,4,'l th')+ln(c,4,c-20,50,'l d')+ln(c,4,c+20,50,'l d')+ci(c-20,57,6,'fa','style="opacity:.5"')+ci(c+20,57,6,'fa','style="opacity:.5"')+pa('M'+(c-18)+' 74Q'+c+' 82 '+(c+18)+' 74','t','marker-end="url(#ahT)"')+tx(c,44,'x10','c b')}
],"Pendulum steps"));

/* 1.4 C2: density */
const scale=(c,txt)=>rc(c-40,70,80,18,'fl',3)+rc(c+2,73,34,12,'fa',2)+tx(c+19,82,txt,'c s');
add("1.4|C2",ST("Density of a liquid and of an irregular solid",[
 {c:["Mass of the empty","cylinder: reading m₁"],d:(c)=>beaker(c-14,12,28,58)+scale(c,'m₁')},
 {c:["Add liquid, read m₂.","Liquid mass m = m₂ − m₁"],d:(c)=>beaker(c-14,12,28,58,.55)+scale(c,'m₂')+ar(c-30,2,c-12,16,'t')},
 {c:["Read V at the bottom","of the meniscus. ρ = m ÷ V"],d:(c)=>beaker(c-14,10,28,70,.6)+eye(c+52,56)+ar(c+40,56,c+16,56,'q')},
 {c:["Solid: read V₁, lower it","on a thread, read V₂"],d:(c)=>beaker(c-14,10,28,70,.74)+ln(c,0,c,56,'l')+ci(c,60,6,'fa')+ln(c-22,38,c-14,38,'l')+tx(c-26,41,'V₁','r s')+ln(c+14,28,c+22,28,'l')+tx(c+26,31,'V₂','s')}
],"Density experiment"));

/* 1.5.1 A C2: load-extension */
add("1.5.1 A|C2",ST("Load and extension of a spring",[
 {c:["Clamp the spring next to","a vertical rule. Read l₀"],d:(c)=>ln(c-26,2,c+10,2,'l th')+pa(zig(c-6,2,50,16,6),'l')+rc(c+22,2,10,80,'fl')+ln(c-6,50,c+22,50,'a d')},
 {c:["Add a load, for example","1.0 N. Read the new length l"],d:(c)=>ln(c-26,2,c+10,2,'l th')+pa(zig(c-6,2,66,20,6),'l')+rc(c-14,66,16,14,'fl')+rc(c+22,2,10,80,'fl')+ln(c-6,66,c+22,66,'a d')},
 {c:["Extension x = l − l₀","Repeat: 2, 4, 6, 8 N"],d:(c)=>ln(c-26,2,c+10,2,'l th')+pa(zig(c-6,2,78,24,6),'l')+rc(c-14,78,16,10,'fl')+ln(c-30,2+48,c+34,2+48,'q d')+ln(c-30,78,c+34,78,'q d')+ar(c+26,50,c+26,78,'t')+ar(c+26,78,c+26,50,'t')+tx(c+32,68,'x','s')},
 {c:["Plot load (y) against","extension (x)"],d:(c)=>ar(c-34,80,c+40,80,'l')+ar(c-34,80,c-34,6,'l')+pa('M'+(c-34)+' 80L'+(c+14)+' 30','a th')+pa('M'+(c+14)+' 30Q'+(c+26)+' 18 '+(c+38)+' 16','a th')+tx(c+40,72,'x','r s')+tx(c-30,12,'F','s')}
],"Load-extension steps"));

/* 1.5.2 S6: moments */
const rule=(w,y=44)=>rc(10,y,w-20,6,'fl');
add("1.5.2|S6",ST("Principle of moments with a metre rule",[
 {c:["Balance the rule on a","pivot at the 50 cm mark"],d:(c,w)=>rule(w)+pa('M'+c+' 50l-9 20h18z','l')},
 {c:["Hang weights on both","sides. Move them to balance"],d:(c,w)=>rule(w)+pa('M'+c+' 50l-9 20h18z','l')+ln(c-44,50,c-44,64,'l')+rc(c-50,64,12,14,'fa')+tx(c-54,76,'W₁','r s')+ln(c+22,50,c+22,66,'l')+rc(c+14,66,16,20,'fa')+tx(c+36,82,'W₂','s')},
 {c:["Measure each distance","d₁ and d₂ from the pivot"],d:(c,w)=>rule(w,38)+pa('M'+c+' 44l-9 18h18z','l')+ln(c-44,44,c-44,58,'l')+rc(c-50,58,12,14,'fa')+ln(c+22,44,c+22,60,'l')+rc(c+14,60,16,18,'fa')+ln(c-44,12,c-44,58,'q d')+ln(c,12,c,38,'q d')+ln(c+22,12,c+22,60,'q d')+ar(c-1,22,c-44,22,'t')+ar(c+1,22,c+22,22,'a')+tx(c-22,16,'d₁','c s')+tx(c+11,16,'d₂','c s')},
 {c:["Moments are equal:","W₁d₁ = W₂d₂. Repeat"],d:(c)=>pa('M'+(c-52)+' 36A16 16 0 1 1 '+(c-36)+' 52','a th','marker-end="url(#ahA)"')+pa('M'+(c+52)+' 36A16 16 0 1 0 '+(c+36)+' 52','t th','marker-end="url(#ahT)"')+tx(c,42,'=','c b')+tx(c-36,76,'W₁d₁','c s')+tx(c+36,76,'W₂d₂','c s')}
],"Moments experiment"));

/* 1.5.3 C2: centre of gravity */
const lam='M-34 -4C-20-30 20-30 34-6C40 14 14 34-6 28C-30 24-42 14-34-4z';
add("1.5.3|C2",ST("Centre of gravity of a plane lamina",[
 {c:["Make three small holes","near the edge"],d:(c)=>'<g transform="translate('+c+',42)">'+pa(lam,'fl')+ci(-26,-2,2.5,'fx')+ci(20,-14,2.5,'fx')+ci(6,24,2.5,'fx')+'</g>'},
 {c:["Hang it from a pin. Hang","a plumb line from the pin"],d:(c)=>ln(c-12,2,c+12,2,'l th')+ci(c,4,2.5,'fx')+ln(c,4,c,82,'l d')+'<g transform="translate('+c+',36) rotate(8)">'+pa(lam,'fl','transform="translate(0,6)"')+'</g>'+ci(c,82,4,'fa')},
 {c:["When still, mark the line","with a pencil. Draw it"],d:(c)=>'<g transform="translate('+c+',46)">'+pa(lam,'fl')+ln(20,-14,20,26,'a th')+ci(20,-14,2.5,'fx')+'</g>'},
 {c:["Repeat for the other holes.","The lines cross at the CG"],d:(c)=>'<g transform="translate('+c+',46)">'+pa(lam,'fl')+ln(-26,-2,34,14,'a')+ln(20,-14,-8,21,'a')+ln(6,24,2,-12,'a')+ci(4,6,4,'fx')+'</g>'}
],"Centre of gravity steps"));

/* 2.2.2 S4: specific heat capacity */
add("2.2.2|S4",ST("Specific heat capacity of a solid",[
 {c:["Measure the mass m of","the metal block"],d:(c)=>rc(c-18,24,36,30,'fl',3)+bal(c,56)+tx(c+42,66,'m','s')},
 {c:["Put in a heater and a","thermometer. Insulate"],d:(c)=>rc(c-22,26,44,40,'l',4,'style="stroke-dasharray:3 3"')+rc(c-16,32,32,28,'fl',3)+ln(c-6,10,c-6,48,'a th')+ln(c+8,10,c+8,48,'q th')+tx(c-6,6,'H','c s')+tx(c+8,6,'θ','c s')},
 {c:["Switch on for time t.","Read V and I"],d:(c)=>rc(c-34,28,68,38,'l',4)+ci(c-12,47,10,'l')+tx(c-12,51,'V','c s')+ci(c+14,47,10,'l')+tx(c+14,51,'I','c s')+ln(c-34,47,c-46,47,'l')+tx(c,84,'E = IVt','c s')},
 {c:["Record the highest","temperature. Δθ = rise"],d:(c)=>rc(c-5,6,10,56,'l',5)+ci(c,66,9,'fa')+rc(c-2,24,4,40,'fa')+tx(c+16,20,'θ final','s')+tx(c+16,62,'θ start','s')+ar(c-26,56,c-26,28,'t')}
],"Specific heat capacity steps"));

/* 2.3.1 C1: conduction in rods */
const RODS=(c,st)=>{const cy=40,L=40,ang=[-135,-45,135,45],nm=['copper','steel','glass','wood'];let g='';
 ang.forEach((a,i)=>{const r=a*Math.PI/180,ux=Math.cos(r),uy=Math.sin(r),ex=E(c+L*ux),ey=E(cy+L*uy);
  g+=pa('M'+c+' '+cy+'L'+ex+' '+ey,'l','style="stroke-width:7"')+pa('M'+c+' '+cy+'L'+ex+' '+ey,'l','style="stroke:#A2CEC5;stroke-width:4.4"');
  [14,24,34].forEach((d,k)=>{const px=E(c+d*ux),py=E(cy+d*uy);const fall=st===2&&k<3-i;g+=ci(px,E(py+(fall?10:0)),2.6,fall?'fa':'fx');});
  g+=tx(E(c+(L+5)*ux),E(cy+(L+5)*uy+(uy<0?-1:8)),nm[i],(ux<0?'r':'')+' sm');});
 return g+(st?flame(c,cy-4):ci(c,cy,3,'fx'));};
add("2.3.1|C1",ST("Comparing thermal conductors with rods and wax",[
 {c:["Rods of equal size: copper,","steel, glass, wood. Wax drops"],d:(c,w)=>RODS(c,0)},
 {c:["Heat the joined ends of all","rods equally with one flame"],d:(c,w)=>RODS(c,1)},
 {c:["Time how long each drop","takes to melt and fall"],d:(c,w)=>RODS(c,2)},
 {c:["Most drops fall from the","best conductor, copper"],d:(c)=>tx(c,24,'copper: first','c s')+tx(c,42,'steel','c s')+tx(c,58,'glass','c s')+tx(c,74,'wood: last','c s')}
],"Conductor experiment"));

/* 2.3.2 C2: convection */
add("2.3.2|C2",ST("Showing convection in a liquid and a gas",[
 {c:["Drop a crystal of KMnO₄","at the bottom of the water"],d:(c)=>beaker(c-30,0,60,52,.85)+ci(c,48,3,'fa')},
 {c:["Heat below the crystal","with a small flame"],d:(c)=>beaker(c-30,0,60,52,.85)+ci(c,48,3,'fa')+flame(c,74)},
 {c:["Purple streams rise, move","across and sink"],d:(c)=>beaker(c-30,0,60,52,.85)+pa('M'+c+' 46C'+c+' 8 '+(c+22)+' 8 '+(c+22)+' 40','a','marker-end="url(#ahA)"')+flame(c,74)},
 {c:["Gas: smoke from a straw","rises up the chimney"],d:(c)=>ln(c-14,16,c-14,80,'l')+ln(c+14,16,c+14,54,'l')+ln(c-32,80,c+32,80,'l th')+flame(c,79)+ar(c,60,c,4,'a')+ar(c+56,68,c+18,68,'t')+tx(c+52,60,'air in','c sm')}
],"Convection experiment"));

/* 2.3.3 S7, S8: emitters and absorbers */
add("2.3.3|S7",ST("Leslie cube: good and bad emitters of infrared",[
 {c:["Fill the metal cube with","hot water"],d:(c)=>cube(c-22,28,44,14)+ar(c+40,2,c+8,24,'a')+tx(c-30,12,'hot water','r s')},
 {c:["Put a detector the same","distance from each side"],d:(c)=>cube(c-16,32,32,10)+ci(c-52,48,7,'l')+ln(c-45,48,c-18,48,'q d')+ci(c+56,38,7,'l')+ln(c+49,38,c+28,38,'q d')+ci(c,6,6,'l')+ln(c,12,c,22,'q d')+ci(c-4,82,6,'l')+ln(c-4,76,c-4,66,'q d')},
 {c:["Bars: dull black, shiny black,","white, silver. Black is highest"],d:(c)=>ln(c-40,70,c+44,70,'l')+rc(c-36,8,14,62,'fa')+rc(c-18,44,14,26,'ft')+rc(c,52,14,18,'fq')+rc(c+18,58,14,12,'fq')}
],"Leslie cube experiment"));
add("2.3.3|S8",ST("Good and bad absorbers of infrared",[
 {c:["Two identical plates, one","dull black, one shiny"],d:(c)=>rc(c-6,12,8,30,'fx')+rc(c-6,50,8,30,'l')+pa(zig(c-40,12,80,20,5),'a')},
 {c:["Equal distances from the","heater. Wax on the back"],d:(c)=>rc(c-6,12,8,30,'fx')+rc(c-6,50,8,30,'l')+pa(zig(c-40,12,80,20,5),'a')+ci(c+8,27,3,'fq')+ci(c+8,65,3,'fq')+ar(c-34,20,c-12,24,'a')+ar(c-34,70,c-12,66,'a')},
 {c:["The wax on the black","plate melts first"],d:(c)=>rc(c-6,12,8,30,'fx')+rc(c-6,50,8,30,'l')+pa(zig(c-40,12,80,20,5),'a')+ci(c+8,44,3,'fq')+ci(c+8,65,3,'fq')+ar(c+14,30,c+14,42,'t')}
],"Absorber experiment"));

/* 3.1 A C2: wave motion */
add("3.1 A|C2",ST("Showing wave motion",[
 {c:["Rope: move one end up and down.","Each part moves up and down only"],d:(c,w)=>pa(sine(14,w-30,44,22,60),'t th')+ar(w-24,14,w-8,14,'a')+ci(40,22,4,'fa')+ar(50,22,50,8,'q')+ar(50,22,50,38,'q')},
 {c:["Spring: push and pull. Waves","are compressions and gaps"],d:(c,w)=>rep(20,i=>{const x=14+i*(w-28)/19+5*Math.sin(2*Math.PI*i/7);return ln(E(x),18,E(x),78,'t');})+ar(14,6,w-14,6,'a')},
 {c:["Water: a cork bobs up and","down. It does not travel"],d:(c,w)=>pa(sine(10,w-10,46,12,50),'t th')+ci(72.5,34,6,'fa')+ar(90,20,90,8,'q')+ar(90,20,90,32,'q')+ar(w-60,80,w-12,80,'a')}
],"Wave motion demonstrations"));

/* 3.2.2 C2: refraction in a block */
add("3.2.2|C2",ST("Refraction of light by a glass block",[
 {c:["Put the glass block on paper.","Draw its outline"],d:(c)=>rc(c-30,24,60,36,'l',2,'style="stroke-dasharray:3 3"')+rc(c-52,6,104,78,'l',4,'style="opacity:.3"')},
 {c:["Shine a narrow ray. Mark","where it enters and leaves"],d:(c)=>rc(c-30,24,60,36,'fl',2)+ln(c-56,6,c-24,24,'a')+ln(c+2,60,c+34,78,'a')+crossx(c-24,24,3)+crossx(c+2,60,3)},
 {c:["Remove the block. Join the","marks to find the inner ray"],d:(c)=>rc(c-30,24,60,36,'l',2,'style="stroke-dasharray:3 3"')+ln(c-56,6,c-24,24,'a')+ln(c-24,24,c+2,60,'a d')+ln(c+2,60,c+34,78,'a')},
 {c:["Measure i and r. The","exit ray is parallel to it"],d:(c)=>rc(c-30,24,60,36,'l',2,'style="stroke-dasharray:3 3"')+ln(c-24,2,c-24,50,'q d')+ln(c-56,6,c-24,24,'a')+ln(c-24,24,c+2,60,'a')+ln(c+2,60,c+34,78,'a')+
   pa('M'+(c-24)+' 6A18 18 0 0 0 '+(c-39.7)+' 15.1','t')+pa('M'+(c-24)+' 42A18 18 0 0 0 '+(c-13.5)+' 38.7','t')+tx(c-44,8,'i','c s')+tx(c-6,46,'r','c s')}
],"Refraction experiment"));

/* 3.4 B C6: speed of sound by echo */
add("3.4 B|C6",ST("Speed of sound by an echo",[
 {c:["Stand about 100 m from a","large wall. Measure d"],d:(c,w)=>person(24,38)+rc(w-22,6,10,78,'fl')+ar(34,84,w-24,84,'l')+ar(w-24,84,34,84,'l')+tx(c,78,'d','c s')},
 {c:["Clap. Sound goes to the","wall"],d:(c,w)=>person(24,38)+rc(w-22,6,10,78,'fl')+rep(3,i=>pa('M'+(40+i*10)+' 24q6 14 0 28','t'))+ar(78,38,w-30,38,'t')},
 {c:["The echo comes back.","Clap in time with it"],d:(c,w)=>person(24,38)+rc(w-22,6,10,78,'fl')+rep(3,i=>pa('M'+(100-i*10)+' 24q-6 14 0 28','a'))+ar(w-30,50,48,50,'a')},
 {c:["Time 20 claps: t. Sound","travels 2d: v = 2d ÷ t"],d:(c)=>ci(c,38,28,'l')+ln(c,38,c+10,26,'a th')+rc(c-4,4,8,6,'fl')+tx(c,80,'v = 2d ÷ t','c s')}
],"Echo experiment"));

/* 4.1 B C8: plotting compass */
add("4.1 B|C8",ST("Plotting a magnetic field line with a compass",[
 {c:["Put the compass near the","N pole. Mark the needle tip"],d:(c)=>rc(c-34,34,28,14,'fa')+rc(c-6,34,28,14,'ft')+tx(c-20,45,'N','c s')+tx(c+8,45,'S','c s')+ci(c-44,22,9,'l')+ln(c-44,28,c-44,16,'a th')+ci(c-44,14,2,'fx')},
 {c:["Move the compass: tail on","the dot. Mark the new tip"],d:(c)=>rc(c-34,34,28,14,'fa')+rc(c-6,34,28,14,'ft')+ci(c-44,14,2,'fx')+ci(c-36,6,9,'l','style="opacity:.5"')+ci(c-40,2,2,'fx')},
 {c:["Repeat until you reach","the S pole"],d:(c)=>rc(c-34,34,28,14,'fa')+rc(c-6,34,28,14,'ft')+[[-44,14],[-38,4],[-24,-4],[-6,-6],[12,-2],[22,10],[28,26]].map(p=>ci(c+p[0],p[1]+4,2,'fx')).join('')},
 {c:["Join the dots. Add arrows","from N to S"],d:(c)=>rc(c-34,34,28,14,'fa')+rc(c-6,34,28,14,'ft')+pa('M'+(c-44)+' 36C'+(c-48)+' -10 '+(c+36)+' -12 '+(c+32)+' 40','t th','marker-end="url(#ahT)"')}
],"Magnetic field plotting"));

/* 4.2.1 C3 and C5 */
add("4.2.1|C3",ST("Producing and detecting electric charge",[
 {c:["Rub a polythene rod with","a dry cloth"],d:(c)=>rc(c-34,26,56,8,'fq',4,'transform="rotate(-12 '+c+' 30)"')+rc(c+10,40,26,16,'fl',3)+ar(c+22,36,c+10,30,'a')},
 {c:["Hang the charged rod on","a thread"],d:(c)=>ln(c,2,c,24,'l')+rc(c-30,24,60,8,'fq',4)+tx(c,54,'− − − −','c s')},
 {c:["Bring a second charged rod:","it repels or attracts"],d:(c)=>rc(c-52,24,56,8,'fq',4)+rc(c+10,24,44,8,'fq',4)+ar(c-6,40,c-26,40,'a')+ar(c+14,40,c+34,40,'a')+tx(c,64,'repel','c s')},
 {c:["Electroscope: the leaf rises","when a charged rod is near"],d:(c)=>ln(c,16,c,52,'l th')+rc(c-14,8,28,8,'fl')+ln(c,52,c+16,34,'a th')+rc(c-34,2,16,5,'fq',3)+ci(c,52,3,'fx')}
],"Charge experiments"));
add("4.2.1|C5",ST("Conductor or insulator?",[
 {c:["Cell, lamp and two clips","in series, with a gap"],d:(c,w)=>pa('M'+(c-14)+' 20H'+(c-46)+'V70H'+(c+46)+'V20H'+(c+14),'l')+rc(c-5,65,10,10,'fl')+lamp(c-46,45,false)+tx(c,12,'gap','c s')},
 {c:["Test material in the gap:","lamp lights: conductor"],d:(c,w)=>pa('M'+(c-46)+' 20H'+(c+46)+'V70H'+(c-46)+'V20','l')+rc(c-14,15,28,10,'fl')+rc(c-5,65,10,10,'fl')+lamp(c-46,45,true)},
 {c:["Lamp stays off:","insulator"],d:(c,w)=>pa('M'+(c-46)+' 20H'+(c+46)+'V70H'+(c-46)+'V20','l')+rc(c-14,15,28,10,'fx',0,'style="opacity:.5"')+rc(c-5,65,10,10,'fl')+lamp(c-46,45,false)}
],"Conductor and insulator test"));

/* 4.2.4 C2: R = V/I */
const circ=(c,w,withV)=>{const L=c-52,R=c+52;
 let g=pa('M'+L+' 70V46','l')+pa('M'+L+' 36V10H'+(c-14),'l')+pa('M'+(c+14)+' 10H'+R+'V30','l')+pa('M'+R+' 50V70','l')+pa('M'+L+' 70H'+(c-12),'l')+pa('M'+(c+14)+' 70H'+R,'l')+
  rc(c-14,4,28,12,'l')+ln(L-6,36,L+6,36,'l')+ln(L-3,46,L+3,46,'l th','style="stroke-width:4"')+
  ci(R,40,10,'l')+tx(R,44,'A','c s')+ln(c-12,70,c+10,60,'l')+ci(c-12,70,1.8,'fx')+ci(c+14,70,1.8,'fx');
 if(withV)g+=pa('M'+(c-20)+' 10V34H'+(c-9),'l')+pa('M'+(c+20)+' 10V34H'+(c+9),'l')+ci(c,34,9,'l')+tx(c,38,'V','c s')+ci(c-20,10,1.8,'fx')+ci(c+20,10,1.8,'fx');
 return g;};
add("4.2.4|C2",ST("Resistance with a voltmeter and an ammeter",[
 {c:["Series circuit: power supply,","switch, ammeter, resistor"],d:(c,w)=>'<g transform="translate(0,8)">'+circ(c,w,false)+'</g>'},
 {c:["Voltmeter in parallel","across the resistor"],d:(c,w)=>'<g transform="translate(0,8)">'+circ(c,w,true)+'</g>'},
 {c:["Close the switch. Read V","and I. Open the switch"],d:(c,w)=>ci(c-26,40,18,'l')+tx(c-26,44,'V','c s')+ci(c+26,40,18,'l')+tx(c+26,44,'A','c s')+tx(c-26,72,'2.4 V','c s')+tx(c+26,72,'0.30 A','c s')},
 {c:["Change the variable resistor.","R = V ÷ I, or gradient"],d:(c)=>ar(c-34,80,c+40,80,'l')+ar(c-34,80,c-34,6,'l')+pa('M'+(c-34)+' 80L'+(c+36)+' 16','a th')+[20,40,60].map(k=>ci(c-34+k*1.05,80-k*.9,2.5,'fx')).join('')+tx(c+40,72,'I','r s')+tx(c-30,12,'V','s')}
],"Resistance experiment"));

/* 4.5.1 C2: induction */
const coilW=(c,mx,ang,dir)=>{let g=pa(helix(c-18,26,4.5,8,5,14,1),'l');
 g+=pa('M'+(c-18)+' 40V58H'+(c-44)+'V84H'+(c-22),'l')+pa('M'+(c+18)+' 12V4H'+(c+44)+'V84H'+(c+22),'l')+meter(c,84,ang,22);
 if(mx!==null)g+=rc(mx,19,56,14,'fx',0,'style="fill:var(--bg);stroke:none"')+rc(mx,19,28,14,'fa')+rc(mx+28,19,28,14,'ft')+tx(mx+14,29,'N','c s')+tx(mx+42,29,'S','c s');
 if(dir)g+=ar(dir>0?mx+4:mx+52,8,dir>0?mx+40:mx+16,8,'a');return g;};
add("4.5.1|C2",ST("Electromagnetic induction with a coil and a magnet",[
 {c:["Connect a coil to a","centre-zero meter"],d:(c)=>coilW(c,null,0,0)},
 {c:["Push the magnet in:","the needle moves one way"],d:(c)=>coilW(c,c-62,.9,1)},
 {c:["Hold it still: the","needle reads zero"],d:(c)=>coilW(c,c-20,0,0)},
 {c:["Pull it out: the other way.","Faster: a larger reading"],d:(c)=>coilW(c,c-62,-.9,-1)}
],"Induction experiment"));

/* 4.5.3 C2: field of a current */
const CARD=(c)=>pa('M'+(c-50)+' 60L'+(c-30)+' 38H'+(c+50)+'L'+(c+30)+' 60Z','fl');
const CMP=(x,y,up)=>ci(x,y,7,'l','style="fill:var(--bg)"')+ar(x,y+(up?4:-4),x,y+(up?-4:4),'t');
add("4.5.3|C2",ST("Magnetic field pattern of a current in a wire",[
 {c:["Pass a vertical wire through","a horizontal card"],d:(c)=>CARD(c)+ln(c,4,c,86,'a th')+ar(c+8,70,c+8,30,'t')+tx(c+14,28,'I up','s')},
 {c:["Large current on. Sprinkle","iron filings and tap"],d:(c)=>CARD(c)+ln(c,4,c,86,'a th')+[12,22,32].map(r=>'<ellipse class="t" cx="'+c+'" cy="49" rx="'+r+'" ry="'+(r*.25)+'" fill="none"/>').join('')},
 {c:["Put plotting compasses on","the card: arrows show direction"],d:(c)=>CARD(c)+ln(c,4,c,86,'a th')+CMP(c-26,50,1)+CMP(c+26,48,0)},
 {c:["Reverse the current:","the compasses reverse"],d:(c)=>CARD(c)+ln(c,86,c,4,'a th')+ar(c+8,30,c+8,70,'t')+tx(c+14,28,'I down','s')+CMP(c-26,50,0)+CMP(c+26,48,1)}
],"Field of a current experiment"));

/* 4.5.4 C1: force on a wire */
const pole=(w,sw)=>rc(2,6,16,76,sw?'ft':'fa')+tx(10,48,sw?'S':'N','c s')+rc(w-18,6,16,76,sw?'fa':'ft')+tx(w-10,48,sw?'N':'S','c s');
const fld=(w,rev)=>(rev?ar(w-22,12,22,12,'t','d'):ar(22,12,w-22,12,'t','d'))+(rev?ar(w-22,78,22,78,'t','d'):ar(22,78,w-22,78,'t','d'));
const wire=(w,k)=>ci(w/2,45,10,'l')+(k===1?crossx(w/2,45,5):k===2?ci(w/2,45,2.6,'fx'):'');
add("4.5.4|C1",ST("Force on a current-carrying wire in a magnetic field",[
 {c:["Wire between the poles:","field from N to S, no current"],d:(c,w)=>pole(w,0)+fld(w,0)+wire(w,0)},
 {c:["Current into the page:","force is downwards"],d:(c,w)=>pole(w,0)+fld(w,0)+wire(w,1)+ar(c,57,c,76,'a')+tx(c+8,70,'F','s cr')},
 {c:["Reverse the current:","force is upwards"],d:(c,w)=>pole(w,0)+fld(w,0)+wire(w,2)+ar(c,33,c,16,'a')+tx(c+8,28,'F','s cr')},
 {c:["Swap the poles: force up.","Reverse both: force as in 2"],d:(c,w)=>pole(w,1)+fld(w,1)+wire(w,1)+ar(c,33,c,16,'a')+tx(c+8,28,'F','s cr')}
],"Force on a wire experiment"));
})();

/* data/figs12.js */
/* round 5, error review: redrawn figures and merge of the step diagrams */
FIGS["3.2.3|C3"]=sv(380,195,
 ln(10,90,370,90,'l')+pa('M200 20Q216 90 200 160Q184 90 200 20','fl')+[80,140,260,320].map(x=>ci(x,90,3,'fx')).join('')+
 tx(80,106,'2F','c s')+tx(140,106,'F','c s')+tx(260,106,'F','c s')+tx(320,106,'2F','c s')+
 ln(40,90,40,50,'t')+ar(40,90,40,52,'t')+tx(40,124,'object','c s')+
 ar(40,50,120,50,'a')+ln(120,50,200,50,'a')+ar(200,50,252,86,'a')+ln(252,86,296,114,'a')+
 ar(40,50,120,70,'q')+ln(120,70,296,114,'q')+
 ln(296,90,296,114,'t')+ar(296,90,296,112,'t')+tx(296,134,'image','c s')+tx(190,186,'object beyond 2F: real, inverted, smaller image','c s'),'Ray diagram, converging lens');
FIGS["3.2.3|C1"]=sv(330,165,
 ln(10,80,320,80,'l')+pa('M150 18Q172 80 150 142Q128 80 150 18Z','fl')+ci(70,80,3,'fx')+ci(230,80,3,'fx')+tx(70,98,'F','c s')+tx(230,98,'F','c s')+
 ar(10,40,100,40,'a')+ln(100,40,150,40,'a')+ar(10,120,100,120,'a')+ln(100,120,150,120,'a')+ar(10,80,100,80,'a')+ln(100,80,150,80,'a')+
 ar(150,40,200,64,'a')+ln(200,64,230,80,'a')+ar(230,80,300,115,'a')+ar(150,120,200,96,'a')+ln(200,96,230,80,'a')+ar(230,80,300,45,'a')+ar(150,80,320,80,'a')+
 tx(165,158,'converging lens: parallel rays meet at F','c s'),'Converging lens')+
 sv(330,175,
 ln(10,85,320,85,'l')+pa('M136 20Q150 85 136 150H164Q150 85 164 20Z','fl')+ci(70,85,3,'fx')+ci(230,85,3,'fx')+tx(70,103,'F','c s')+tx(230,103,'F','c s')+
 ar(10,55,100,55,'a')+ln(100,55,150,55,'a')+ar(10,115,100,115,'a')+ln(100,115,150,115,'a')+ar(10,85,100,85,'a')+ln(100,85,150,85,'a')+
 ar(157,56,270,18,'a')+ar(157,114,270,152,'a')+ar(157,85,320,85,'a')+
 ln(150,55,70,85,'q d')+ln(150,115,70,85,'q d')+tx(165,170,'diverging: rays spread out, seem to come from F','c s'),'Diverging lens');
FIGS["3.2.4|C1"]=(()=>{const C=[['#B03A4E','red'],['#E07B39','orange'],['#E8D44D','yellow'],['#5DAA5D','green'],['#3B7DD8','blue'],['#8A4FD0','violet']];
 return sv(460,210,
 pa('M190 30L150 150H230Z','fl')+cl(20,130,167,100,'#E2E3D5',3)+cl(167,100,214,107,'#E2E3D5',3)+
 C.map((c,i)=>cl(214,107,395,124+i*14,c[0],2.4)+tx(402,128+i*14,c[1],'s')).join('')+
 tx(20,116,'white light','s')+tx(230,200,'red bends least, violet bends most: dispersion','c s'),'Dispersion in a prism');})();
FIGS["4.2.2|C3"]=sv(400,130,
 rc(20,40,360,44,'l',22)+rep(9,i=>ci(50+i*37,62,5,'ft'))+tx(8,66,'+','c b ac')+tx(392,66,'−','c b ac')+ar(300,110,100,110,'t')+tx(200,126,'electrons drift to the positive terminal','c s')+ar(100,24,300,24,'a')+tx(200,16,'conventional current: + to −','c s'),'Current in a metal');
FIGS["4.2.2|C4"]=sv(420,150,
 ar(20,80,190,80,'l')+ar(20,80,20,14,'l')+tx(190,96,'t','r s')+tx(28,22,'I','s')+ln(20,42,190,42,'a th')+tx(105,32,'d.c.: constant direction','c s')+
 ar(230,80,400,80,'l')+ar(230,140,230,14,'l')+tx(400,96,'t','r s')+tx(238,22,'I','s')+pa(sine(230,400,80,30,85),'t th')+tx(315,140,'a.c.: reverses direction','c s'),'d.c. and a.c.');
FIGS["4.3.2|C1"]=sv(480,175,
 pa('M106 30H20V130H60M80 130H140M160 130H200V30H114','l')+ln(106,22,106,38)+ln(114,26,114,34,'l th')+tx(110,16,'cell','c s')+lamp(70,130)+lamp(150,130)+ar(20,64,20,92,'a')+tx(28,82,'I','s')+ar(200,92,200,64,'a')+tx(186,82,'I','s')+tx(110,162,'series: same I; V adds up','c s')+
 pa('M280 30H450V130H280V98M280 62V30','l')+ln(270,70,290,70)+ln(274,78,286,78,'l th')+tx(264,76,'cell','r s')+
 ln(340,30,340,70)+ln(340,90,340,130)+lamp(340,80)+ln(410,30,410,70)+ln(410,90,410,130)+lamp(410,80)+
 ar(292,30,318,30,'a')+tx(305,22,'I','c s')+ar(340,42,340,58,'a')+tx(350,54,'I₁','s')+ar(410,42,410,58,'a')+tx(420,54,'I₂','s')+ar(280,122,280,104,'a')+tx(290,118,'I','s')+tx(365,162,'parallel: I = I₁ + I₂; same V','c s'),'Series and parallel circuits');
FIGS["4.4|C2"]=sv(380,205,
 rc(100,20,180,130,'fl',14)+rc(120,36,30,60,'l',0,'style="fill:#6b4a2a"')+rc(175,36,30,60,'l',0,'style="fill:#3B7DD8"')+rc(230,36,30,60,'l',0,'style="fill:#5DAA5D"')+
 rc(240,36,6,60,'fx',0,'style="fill:#E8D44D;stroke:none"')+rc(250,36,6,60,'fx',0,'style="fill:#E8D44D;stroke:none"')+
 tx(135,112,'live','c s')+tx(190,112,'neutral','c s')+tx(245,112,'earth','c s')+rc(124,66,22,12,'fa')+tx(190,132,'red block: fuse in the live wire','c s')+
 tx(190,174,'brown: live    blue: neutral','c s')+tx(190,190,'green and yellow stripes: earth','c s'),'Mains plug');
/* 4.5.1|C2: coil wired to the meter; magnet and needle move on the same 4 s cycle */
FIGS["4.5.1|C2"]=sv(400,200,
 pa(helix(180,95,5.5,16,9,28,-1),'l')+
 pa('M180 67V40H330V67','l')+pa('M268 123V150H330V123','l')+ci(330,95,28,'l')+
 rep(5,i=>{const a=(-60+i*30)*Math.PI/180;return ln(E(330+22*Math.sin(a)),E(118-22*Math.cos(a)),E(330+27*Math.sin(a)),E(118-27*Math.cos(a)));})+
 gr(ln(330,118,330,84,'a th'),'f-nd','transform-origin:330px 118px')+ci(330,118,3.5,'fx')+tx(330,172,'galvanometer','c s')+
 gr(rc(20,83,50,24,'fa')+rc(70,83,50,24,'ft')+tx(45,100,'N','c')+tx(95,100,'S','c'),'f-br')+
 ar(30,62,100,62,'t')+tx(66,52,'magnet moves in','c s')+tx(150,184,'magnet moving: the needle deflects','c s')+tx(150,196,'magnet at rest: no e.m.f.','c s'),'Electromagnetic induction');
/* merge the step diagrams after the main figure of each point */
Object.keys(STEPFIG||{}).forEach(k=>{FIGS[k]=(FIGS[k]||'')+STEPFIG[k];});

/* data/figs13.js */
/* round 6-7: new diagrams. Waves, signals, equations and key ideas. Wrapped so helper names stay local. */
(()=>{
const F=(c,o)=>'style="fill:'+c+(o?';opacity:'+o:'')+'"';
const tri=(x,y,w,h,top,bl,br)=>pa('M'+(x+w/2)+' '+y+'L'+(x+w)+' '+(y+h)+'H'+x+'Z','fl')+ln(x+w*.22,y+h*.55,x+w*.78,y+h*.55,'l')+ln(x+w/2,y+h*.55,x+w/2,y+h,'l')+
 tx(x+w/2,y+h*.45,top,'c b')+tx(x+w*.3,y+h*.9,bl,'c b')+tx(x+w*.7,y+h*.9,br,'c b');
const sq=(x0,hi,lo,bits,wd)=>{let d='M'+x0+' '+(bits[0]?hi:lo);bits.forEach((b,i)=>{const y=b?hi:lo;if(i&&bits[i-1]!==b)d+='V'+y;d+='H'+(x0+(i+1)*wd);});return d;};
const noise=(x,k)=>Math.sin(x*1.9+k)*2.2+Math.sin(x*.77+2*k)*1.8;
const nsine=(x0,x1,cy,A,L,k)=>{let d='';for(let x=x0;x<=x1;x+=1.5){const y=cy-A*Math.sin(2*Math.PI*(x-x0)/L)+noise(x,k);d+=(d?'L':'M')+E(x)+' '+E(y);}return d;};
const nsq=(x0,hi,lo,bits,wd,k)=>{let d='';for(let x=x0;x<=x0+bits.length*wd;x+=1.5){const i=Math.min(bits.length-1,Math.floor((x-x0)/wd));d+=(d?'L':'M')+E(x)+' '+E((bits[i]?hi:lo)+noise(x,k));}return d;};
const box=(x,y,w,h,t,c='fl')=>rc(x,y,w,h,c,6)+tx(x+w/2,y+h/2+3,t,'c s');
const ARR=(x1,y1,x2,y2,c='q')=>ar(x1,y1,x2,y2,c);

/* ---- sound: pitch and amplitude table ---- */
FIGS["3.4 B|C7"]=sv(470,232,
 tx(180,14,'low pitch (low frequency)','c s ac')+tx(350,14,'high pitch (high frequency)','c s ac')+
 tx(8,66,'quiet','s')+tx(8,78,'small','s')+tx(8,90,'amplitude','s')+tx(8,166,'loud','s')+tx(8,178,'large','s')+tx(8,190,'amplitude','s')+
 [0,1].map(r=>[0,1].map(c=>{const x=100+c*170,y=24+r*100,A=r?22:8,L=c?26:80;return rc(x,y,160,86,'l',8,'style="opacity:.5"')+pa(sine(x+6,x+154,y+43,A,L),'a th')+ln(x+6,y+43,x+154,y+43,'q d')+
  tx(x+80,y+80,(r?'loud':'quiet')+', '+(c?'high':'low')+' pitch','c sm');}).join('')).join('')+
 tx(235,226,'amplitude sets loudness. Frequency sets pitch. They change separately.','c s'),'Pitch and loudness table');

/* ---- analogue and digital ---- */
FIGS["3.3 B|S8"]=sv(470,176,
 tx(115,14,'Analogue signal','c cap')+gax(20,120,200,90,'time','')+pa(sine(24,216,66,34,90),'a th')+tx(115,152,'varies continuously: any value','c s')+tx(115,166,'from the lowest to the highest','c s')+
 tx(355,14,'Digital signal','c cap')+gax(250,120,200,90,'time','')+pa(sq(254,40,100,[1,0,1,1,0,0,1,0],23),'t th')+
 tx(246,44,'1','r b')+tx(246,104,'0','r b')+tx(355,152,'only two values: on (1) or off (0)','c s')+tx(355,166,'no values in between','c s'),'Analogue and digital signals');
FIGS["3.3 B|S9"]=sv(500,126,
 box(10,52,70,40,'sound wave','fq')+ARR(80,72,110,72)+box(112,52,78,40,'microphone')+ARR(190,72,220,72)+
 pa(sine(222,290,72,24,50),'a th')+tx(256,112,'analogue signal','c s')+
 ARR(296,72,320,72)+box(322,40,64,64,'','fl')+tx(354,66,'sample','c s')+tx(354,80,'and code','c s')+ARR(386,72,410,72)+
 tx(452,62,'1 0 1 1','c b ac')+tx(452,80,'0 1 1 0','c b ac')+tx(452,112,'digital signal','c s')+
 tx(250,20,'Sound can be sent as an analogue signal or as a digital signal','c s'),'Sound as analogue or digital');
FIGS["3.3 B|C5"]=sv(430,210,
 ci(110,105,28,'fl')+tx(110,109,'Earth','c s')+
 ci(110,105,58,'t','fill="none" style="stroke-dasharray:3 4"')+ci(110,105,88,'a','fill="none" style="stroke-dasharray:5 4"')+
 rc(59,64,12,8,'fa',2)+tx(65,58,'L','c b')+rc(160,34,14,9,'fa',2)+tx(167,28,'G','c b')+
 tx(222,60,'L: low orbit, about 1000 km up.','s')+tx(222,74,'Fast. Little delay in the signal.','s')+
 tx(222,110,'G: geostationary, about 36 000 km.','s')+tx(222,124,'Orbit time 24 h, above one point.','s')+tx(222,138,'TV and some phones. Longer delay.','s')+
tx(222,170,'Satellites use microwaves:','s ac')+tx(222,184,'they pass through the atmosphere','s ac'),'Satellite orbits');
})();

/* data/figs14.js */
/* round 7: extra diagrams for chapters 1 to 3 (motion, energy, thermal, waves) */
(()=>{
const F=(c,o)=>'style="fill:'+c+(o?';opacity:'+o:'')+'"';
const tri=(x,y,w,h,top,bl,br)=>pa('M'+(x+w/2)+' '+y+'L'+(x+w)+' '+(y+h)+'H'+x+'Z','fl')+ln(x+w*.22,y+h*.55,x+w*.78,y+h*.55,'l')+ln(x+w/2,y+h*.55,x+w/2,y+h,'l')+
 tx(x+w/2,y+h*.45,top,'c b')+tx(x+w*.3,y+h*.9,bl,'c b')+tx(x+w*.7,y+h*.9,br,'c b');
const flame=(x,y)=>pa('M'+x+' '+y+'q-9-12 0-22q3 8 9 9q4-9 0-19q14 14 9 32z','a');
const beaker=(x,y,w,h,lq)=>(lq?rc(x+2,y+h*(1-lq),w-4,h*lq-2,'fl'):'')+pa('M'+x+' '+y+'V'+(y+h)+'H'+(x+w)+'V'+y,'l');
const person=(x,y)=>ci(x,y-14,5,'l')+ln(x,y-9,x,y+10,'l')+ln(x-8,y-2,x+8,y-2,'l')+ln(x,y+10,x-6,y+24,'l')+ln(x,y+10,x+6,y+24,'l');
const eq=(x,y,t)=>tx(x,y,t,'c b ac');
const car=(x,y,c='fa')=>rc(x,y-12,30,12,c,3)+rc(x+7,y-20,16,9,c,2)+ci(x+7,y,4,'fx')+ci(x+23,y,4,'fx');
const sp=(cx,cy,n,sd)=>rep(n,i=>{const a=i*2.4+sd,r=(i%5+1)*3.6;return ci(E(cx+r*Math.cos(a)*1.2),E(cy+r*Math.sin(a)),1.8,'fx');});
const road=(x1,x2,y)=>ln(x1,y,x2,y,'l th');
const flagp=(x,y)=>ln(x,y,x,y-26,'l')+pa('M'+x+' '+(y-26)+'l14 5l-14 5z','fa');

/* ---- motion ---- */
FIGS["1.2 A|C3"]=sv(380,138,
 road(20,360,92)+flagp(30,92)+flagp(340,92)+car(120,92)+tx(30,106,'start','c s')+tx(340,106,'finish','c s')+
 dim(30,50,340,'total distance = 120 m')+tx(185,70,'total time = 10 s','c s')+
 eq(190,124,'average speed = distance ÷ time = 120 ÷ 10 = 12 m/s'),'Average speed');
FIGS["1.2 A|C2"]=sv(380,128,
 road(20,360,52)+car(40,52)+ar(80,38,170,38,'a')+tx(125,30,'20 m/s to the right','c s')+
 road(20,360,108)+car(300,108,'ft')+ar(290,94,200,94,'t')+tx(245,86,'20 m/s to the left','c s')+
 tx(190,124,'same speed, different velocity','c s ac'),'Speed and velocity');
FIGS["1.2 A|S9"]=sv(380,138,
 road(20,360,70)+car(30,70)+car(160,70)+car(290,70)+
 tx(45,28,'t = 0','c s')+tx(45,40,'0 m/s','c s')+tx(175,28,'t = 2 s','c s')+tx(175,40,'10 m/s','c s')+tx(305,28,'t = 4 s','c s')+tx(305,40,'20 m/s','c s')+
 ar(80,66,150,66,'a')+ar(210,66,280,66,'a')+
 eq(190,104,'acceleration = change in velocity ÷ time')+eq(190,122,'a = (20 − 0) ÷ 4 = 5 m/s²'),'Acceleration');
FIGS["1.2 A|S12"]=sv(380,138,
 road(20,360,70)+car(30,70)+car(290,70,'ft')+tx(45,40,'20 m/s','c s')+tx(305,40,'0 m/s','c s')+ar(70,60,280,60,'t')+tx(175,52,'brakes for 5 s','c s')+
 eq(190,104,'a = (0 − 20) ÷ 5 = −4 m/s²')+tx(190,122,'negative acceleration = deceleration','c s'),'Deceleration');
FIGS["1.2 B|C7"]=sv(300,188,
 gax(40,128,230,100,'','speed / m/s')+tx(155,158,'time / s','c s')+pa('M40 128L130 40H250V128Z','fl')+pa('M40 128L130 40H250','a th')+
 tx(32,44,'20','r s')+tx(130,142,'4','c s')+tx(250,142,'10','c s')+ln(130,40,130,128,'q d')+
 tx(180,88,'area under the line','c s')+tx(180,100,'= distance','c s')+eq(150,178,'distance = ½ × 4 × 20 + 6 × 20 = 160 m'),'Area under a speed-time graph');
FIGS["1.3|C3"]=sv(380,138,
 rc(40,42,40,40,'fa',3)+tx(60,66,'1 kg','c b')+ar(60,86,60,124,'t')+tx(70,112,'W = 9.8 N','s')+
 tri(150,22,90,78,'W','m','g')+tx(195,118,'W = mg','c b ac')+
 eq(310,56,'g = W ÷ m')+tx(310,74,'= 9.8 ÷ 1','c s')+tx(310,88,'= 9.8 N / kg','c s'),'Weight and gravitational field strength');
FIGS["1.3|C2"]=sv(380,150,
 ci(66,82,36,'fl')+tx(66,86,'Earth','c s')+rc(50,10,32,24,'fa',3)+tx(66,27,'1 kg','c b')+ar(66,36,66,44,'a')+
 tx(66,128,'g = 9.8 N / kg','c s')+tx(66,142,'weight 9.8 N','c s ac')+
 ci(220,82,22,'fq')+tx(220,86,'Moon','c s')+rc(204,10,32,24,'fa',3)+tx(220,27,'1 kg','c b')+ar(220,36,220,56,'a')+
 tx(220,128,'g = 1.6 N / kg','c s')+tx(220,142,'weight 1.6 N','c s ac')+
 tx(316,60,'mass stays','s')+tx(316,72,'the same','s')+tx(316,92,'weight','s')+tx(316,104,'changes','s'),'Mass and weight');
FIGS["1.3|C1"]=FIGS["1.3|C2"];FIGS["1.3|S5"]=FIGS["1.3|C2"];
FIGS["1.4|C1"]=sv(380,138,
 rc(40,30,70,56,'fl',3)+tx(75,54,'m = 270 g','c s')+tx(75,70,'V = 100 cm³','c s')+
 tri(150,18,90,78,'ρ','m','V')+tx(195,114,'ρ = m ÷ V','c b ac')+
 tx(310,50,'ρ = 270 ÷ 100','c s')+eq(310,68,'= 2.7 g / cm³')+tx(310,92,'1 g / cm³ = 1000','c sm')+tx(310,104,'kg / m³','c sm'),'Density');
FIGS["1.4|S4"]=sv(360,150,
 rc(30,16,100,100,'l',4)+rc(31,17,98,28,'fq',2,F('#E2E3D5','.8'))+rc(31,45,98,34,'fl')+rc(31,79,98,36,'fx',2,F('#4A4455','.55'))+
 tx(80,35,'oil 0.8','c s')+tx(80,66,'water 1.0','c s')+tx(80,102,'mercury 13.6','c s')+
 tx(210,40,'Less dense liquids','s')+tx(210,52,'float on top of','s')+tx(210,64,'denser liquids.','s')+ar(150,30,150,100,'a')+tx(160,92,'density','s')+tx(160,104,'rises','s')+tx(80,136,'densities in g / cm³','c s'),'Liquids layering by density');
FIGS["1.5.2|C1"]=sv(380,140,
 rc(80,56,220,12,'fl',5)+ci(92,62,8,'l')+ci(92,62,2,'fx')+tx(92,84,'pivot','c sm')+ar(260,102,260,70,'a')+tx(260,114,'force F = 20 N','c s')+
 dim(92,40,260,'distance d = 0.30 m')+ln(92,40,92,52,'q d')+ln(260,40,260,54,'q d')+
 eq(190,134,'moment = F × d = 20 × 0.30 = 6.0 N m'),'Moment of a force');
FIGS["1.5.2|C3"]=sv(380,146,
 rc(30,52,320,8,'fl')+pa('M190 60l-14 24h28z','l')+
 ln(100,60,100,78,'l')+rc(88,78,24,24,'fa',2)+tx(100,94,'20 N','c s')+ln(250,60,250,76,'l')+rc(238,76,24,24,'ft',2)+tx(250,92,'10 N','c sm')+
 dim(100,40,190,'0.30 m')+dim(190,40,250,'0.15 m')+
 eq(190,124,'clockwise = anticlockwise: 20 × 0.30 = 6, 10 × 0.60 = 6')+tx(190,140,'(use a longer lever for the smaller force)','c s'),'Principle of moments');
FIGS["1.5.3|C1"]=sv(370,150,
 pa('M70 40L150 20L240 50L220 110L120 125L60 90Z','fl')+ci(148,72,5,'fx')+tx(262,68,'centre of gravity','s ac')+ar(148,77,148,140,'a')+tx(158,138,'weight W','s')+
 tx(150,14,'the whole weight seems to act here','c s'),'Centre of gravity');
FIGS["1.5.3|C3"]=sv(440,162,
 rc(30,70,70,26,'fl',2)+ci(65,84,3,'fx')+ln(65,84,65,106,'a')+tx(65,122,'stable','c s')+tx(65,134,'low centre of','c sm')+tx(65,145,'gravity, wide base','c sm')+
 rc(180,26,34,70,'fl',2)+ci(197,56,3,'fx')+ln(197,56,197,106,'a')+tx(197,122,'less stable','c s')+tx(197,134,'high centre of','c sm')+tx(197,145,'gravity, narrow base','c sm')+
 pa('M320 96L370 82L390 30L340 44Z','fl')+ci(355,66,3,'fx')+ln(355,66,355,108,'a')+ln(310,96,400,96,'l th')+tx(355,122,'topples','c s')+tx(355,134,'line of weight is','c sm')+tx(355,145,'outside the base','c sm'),'Stability');
FIGS["1.6|S1"]=sv(400,130,
 car(30,60,'ft')+tx(47,36,'1000 kg','c s')+ar(80,50,140,50,'a')+tx(110,42,'10 m/s','c s')+
 ci(250,56,8,'fa')+tx(250,36,'0.5 kg','c s')+ar(266,56,326,56,'a')+tx(296,48,'10 m/s','c s')+
 tx(95,84,'p = mv','c b')+tx(95,98,'= 1000 × 10','c s')+eq(95,112,'= 10 000 kg m / s')+
 tx(290,84,'p = mv','c b')+tx(290,98,'= 0.5 × 10','c s')+eq(290,112,'= 5 kg m / s'),'Momentum');
FIGS["1.6|S2"]=sv(330,186,
 gax(40,130,240,100,'time / s','force / N')+rc(80,60,120,70,'fl',0)+tx(140,100,'area = F × t','c b')+tx(140,114,'= impulse','c s')+
 tx(34,64,'F','r s')+ln(40,60,80,60,'q d')+ln(200,130,200,138,'l')+tx(200,150,'t','c s')+
 eq(170,178,'impulse = F t = change in momentum'),'Impulse');
FIGS["1.7.1|S4"]=sv(380,138,
 car(30,60)+ar(70,50,110,50,'a')+tx(50,38,'v = 3 m/s','c s')+tx(60,86,'m = 2 kg','c s')+
 car(210,60)+ar(250,50,330,50,'a')+tx(240,38,'v = 6 m/s','c s')+tx(240,86,'m = 2 kg','c s')+
 tx(70,104,'Ek = ½ m v² = 9 J','c s')+tx(250,104,'Ek = ½ m v² = 36 J','c s')+eq(190,128,'double the speed: four times the kinetic energy'),'Kinetic energy');
FIGS["1.7.1|S5"]=sv(340,170,
 ln(40,148,160,148,'l th')+rc(70,30,34,24,'fa',3)+tx(87,46,'2 kg','c s')+ln(87,54,87,148,'q d')+
 rc(70,124,34,24,'fa',3,F('#B03A4E','.35'))+ar(130,98,130,56,'t')+ar(130,98,130,142,'t')+tx(138,106,'h = 5 m','s')+
 eq(250,60,'ΔEp = m g Δh')+tx(250,80,'= 2 × 9.8 × 5','c s')+eq(250,100,'= 98 J'),'Gravitational potential energy');
FIGS["1.7.1|C3"]=sv(440,170,
 ln(130,24,300,24,'l th')+ln(215,24,130,100,'l')+ci(130,106,8,'fa')+ln(215,24,215,114,'l d')+ci(215,122,8,'fa')+ln(215,24,300,100,'l')+ci(300,106,8,'fa')+
 tx(120,132,'top: all','c sm')+tx(120,143,'potential energy','c sm')+tx(215,148,'bottom: all','c sm')+tx(215,159,'kinetic energy','c sm')+tx(310,132,'top again: all','c sm')+tx(310,143,'potential energy','c sm')+
 tx(215,14,'Energy is never lost: it changes form. Total stays the same.','c s ac'),'Conservation of energy');
FIGS["1.7.1|S6"]=FIGS["1.7.1|C3"];
FIGS["1.7.2 · 1.7.4|W2"]=sv(380,134,
 road(20,360,86)+rc(40,56,36,30,'fa',3)+ar(10,70,40,70,'a')+tx(8,104,'F = 50 N','s')+dim(40,40,300,'distance moved d = 4 m')+ln(300,40,300,86,'q d')+
 eq(190,120,'W = F d = 50 × 4 = 200 J'),'Work done');
FIGS["1.7.2 · 1.7.4|W1"]=FIGS["1.7.2 · 1.7.4|W2"];
FIGS["1.7.2 · 1.7.4|P1"]=sv(380,148,
 person(60,64)+rc(44,92,32,16,'fa',2)+ar(80,88,80,60,'a')+tx(60,128,'200 J in 10 s','c s')+eq(60,142,'P = 20 W')+
 person(220,64)+rc(204,92,32,16,'fa',2)+ar(240,88,240,60,'a')+tx(220,128,'200 J in 5 s','c s')+eq(220,142,'P = 40 W')+
 tx(320,60,'P = W ÷ t','c b ac')+tx(320,76,'same work,','c s')+tx(320,88,'less time:','c s')+tx(320,100,'more power','c s'),'Power');
FIGS["1.7.3|S7"]=sv(420,160,
 rc(20,30,90,60,'fl',2)+tx(65,64,'100 J input','c s')+
 pa('M110 30L230 30L230 54L110 54Z','fl','style="fill-opacity:.7"')+tx(290,46,'40 J useful','c s')+
 pa('M110 54C170 54 170 104 230 104L230 140C170 140 170 90 110 90Z','fx','style="fill:#B03A4E;opacity:.55"')+tx(290,128,'60 J wasted as heat','c s')+
 eq(360,60,'efficiency')+eq(360,78,'= useful ÷ input')+eq(360,96,'= 40 ÷ 100')+eq(360,114,'= 40 %'),'Efficiency Sankey diagram');
FIGS["1.8|C1"]=sv(380,150,
 rc(30,38,60,50,'fa',3)+ar(60,6,60,36,'a')+tx(100,22,'F = 100 N','s')+ln(20,88,100,88,'l th')+tx(60,106,'A = 2 m²','c s')+eq(60,122,'p = 50 Pa')+
 rc(150,56,24,32,'fa',3)+ar(162,6,162,54,'a')+tx(190,22,'F = 100 N','s')+ln(140,88,184,88,'l th')+tx(162,106,'A = 0.5 m²','c s')+eq(162,122,'p = 200 Pa')+
 tri(270,22,90,78,'p','F','A')+tx(315,118,'p = F ÷ A','c b ac'),'Pressure');
FIGS["1.5.1 B|C4"]=sv(380,120,
 road(20,360,76)+rc(150,48,50,28,'fl',3)+ar(150,62,100,62,'t')+tx(120,54,'friction 6 N','c s')+ar(200,62,250,62,'a')+tx(235,54,'pull 6 N','c s')+
 ar(260,36,330,36,'q')+tx(295,28,'velocity','c s')+tx(190,104,'balanced forces: resultant 0, so the velocity stays the same','c s ac'),'Newton first law');
FIGS["1.5.1 B|C5"]=sv(380,124,
 road(20,360,76)+rc(130,48,50,28,'fl',3)+ar(130,62,90,62,'t')+tx(100,54,'4 N','c s')+ar(180,62,270,62,'a')+tx(235,54,'10 N','c s')+
 eq(190,102,'resultant 10 − 4 = 6 N to the right: the object speeds up')+tx(190,118,'a = F ÷ m','c s'),'Resultant force changes velocity');
FIGS["1.5.1 B|S12"]=sv(380,200,
 ci(150,100,60,'l','fill="none" style="stroke-dasharray:4 4"')+ci(150,100,5,'fx')+rc(36,92,0,0,'l')+ci(210,100,10,'fa')+ln(150,100,200,100,'l')+
 ar(210,92,210,50,'t')+tx(222,60,'velocity (tangent)','s')+ar(198,100,162,100,'a')+tx(180,88,'force','c s ac')+tx(150,118,'centre','c sm')+
 tx(150,180,'force at right angles to the motion','c s')+tx(150,194,'changes direction, not speed','c s'),'Circular motion');
FIGS["1.5.1 C|C7"]=sv(320,150,
 rc(60,14,100,110,'fl',4,F('#549B97','.3'))+ci(110,50,10,'fa')+ar(110,64,110,104,'a')+tx(122,92,'motion','s')+ar(124,70,124,34,'t')+tx(132,50,'drag','s')+tx(110,142,'drag in a liquid opposes the motion','c s'),'Drag in a liquid');
FIGS["1.5.1 C|C8"]=sv(380,160,
 pa('M58 40Q110 -14 162 40Z','fa')+ln(58,40,102,56,'l')+ln(84,40,104,56,'l')+ln(136,40,116,56,'l')+ln(162,40,118,56,'l')+
 person(110,60)+ar(110,100,110,148,'a')+tx(120,126,'weight','s')+ar(170,120,170,72,'t')+tx(178,66,'air resistance','s')+
 tx(262,80,'drag rises as speed','s')+tx(262,92,'rises, until the forces','s')+tx(262,104,'balance','s'),'Drag in air');

/* ---- thermal physics ---- */
const box=(x,y,w,h)=>rc(x,y,w,h,'l',6,'style="opacity:.55"');
FIGS["2.1.2|C1"]=sv(430,150,
 box(10,24,120,90)+rep(5,i=>rep(4,j=>ci(30+i*18,42+j*18,7,'fq')))+tx(70,16,'solid','c cap')+tx(70,134,'close, regular, vibrate','c sm')+
 box(150,24,120,90)+[[168,100],[186,70],[210,96],[236,76],[250,100],[196,44],[228,48],[170,52],[244,40],[216,76]].map(p=>ci(p[0],p[1],7,'fq')).join('')+tx(210,16,'liquid','c cap')+tx(210,134,'close, random, slide','c sm')+
 box(290,24,120,90)+[[306,44],[340,70],[386,36],[320,96],[372,92],[356,48],[400,74],[334,102]].map(p=>ci(p[0],p[1],7,'fq')).join('')+tx(350,16,'gas','c cap')+tx(350,134,'far apart, random, fast','c sm'),'States of matter');
FIGS["2.1.2|C2"]=FIGS["2.1.2|C1"];FIGS["2.1.2|S6"]=FIGS["2.1.2|C1"];
FIGS["2.1.2|C4"]=sv(380,178,
 pa('M60 120L90 90L80 60L120 70L150 40L170 70L210 60L230 95L270 80','a th')+ci(270,80,8,'fa')+tx(270,106,'smoke particle','c s')+
 sp(120,120,14,1)+sp(200,110,14,3)+sp(300,50,14,5)+sp(230,40,10,2)+
 ar(300,98,276,86,'t')+tx(190,158,'air particles are too small to see:','c s ac')+tx(190,171,'they hit the smoke from random sides','c s ac'),'Brownian motion');
FIGS["2.1.2|S7"]=sv(350,150,
 rc(30,20,190,100,'l',2)+ln(220,20,220,120,'l th')+[[60,50,1],[110,80,2],[150,40,3],[80,100,4],[180,100,5],[130,60,6]].map(p=>ci(p[0],p[1],5,'fq')).join('')+
 ar(190,56,214,56,'t')+ar(186,90,214,90,'t')+tx(250,60,'particles hit','s')+tx(250,72,'the wall:','s')+tx(250,84,'many hits','s')+tx(250,96,'= pressure','s'),'Gas pressure');
FIGS["2.1.3|C1"]=sv(430,150,
 box(20,20,100,100)+[[40,40],[90,60],[60,90],[100,100],[44,70]].map(p=>ci(p[0],p[1],5,'fq')).join('')+tx(70,136,'cooler: slower, fewer hits','c sm')+
 box(150,20,100,100)+[[170,40],[230,60],[190,90],[236,100],[200,60]].map(p=>ci(p[0],p[1],5,'fq')).join('')+ar(176,46,206,46,'a')+ar(232,80,210,100,'a')+tx(200,136,'hotter: faster, harder hits','c sm')+
 tx(345,56,'volume fixed:','c s')+tx(345,70,'higher temperature','c s')+tx(345,84,'gives higher pressure','c s'),'Gas pressure and temperature');
FIGS["2.1.3|C2"]=sv(330,200,
 rc(62,24,16,146,'l',8)+rc(64,60,12,108,'fa',6)+
 tx(100,34,'100 °C = 373 K','s')+tx(100,52,'water boils','s')+tx(100,100,'0 °C = 273 K','s')+tx(100,114,'ice melts','s')+tx(100,164,'−273 °C = 0 K','s')+tx(100,178,'absolute zero','s')+
 eq(250,100,'T (K) = θ (°C) + 273')+tx(250,118,'a rise of 1 °C is','c s')+tx(250,130,'a rise of 1 K','c s'),'Kelvin and Celsius');
FIGS["2.2.3|C2"]=sv(400,200,
 gax(50,160,320,130,'time','temperature / °C')+pa('M50 150L100 120','a th')+pa('M100 120H160','a th')+pa('M160 120L250 56','a th')+pa('M250 56H320','a th')+pa('M320 56L360 30','a th')+
 tx(44,124,'0','r s')+tx(44,60,'100','r s')+ln(50,120,100,120,'q d')+ln(50,56,250,56,'q d')+
 tx(78,152,'ice','c s')+tx(130,110,'melting','c s')+tx(222,108,'water','c s')+tx(286,48,'boiling','c s')+tx(346,64,'steam','c s')+
 tx(210,182,'temperature stays constant while the state changes','c s ac'),'Heating curve of water');
FIGS["2.2.3|S6"]=sv(400,162,
 tx(100,14,'Boiling','c cap')+beaker(40,26,120,86,.8)+rep(5,i=>ci(60+i*20,100-(i%2)*30,4+i%3,'l'))+ci(100,70,5,'l')+flame(100,134)+tx(100,150,'whole liquid, at 100 °C','c s')+
 tx(300,14,'Evaporation','c cap')+beaker(240,26,120,86,.7)+ar(260,50,260,30,'t')+ar(300,50,300,30,'t')+ar(340,50,340,30,'t')+tx(300,150,'surface only, any temperature','c s'),'Boiling and evaporation');
FIGS["2.2.3|C5"]=FIGS["2.2.3|S6"];
FIGS["2.3.1|S3"]=sv(400,150,
 box(10,20,170,96)+rep(6,i=>rep(4,j=>ci(30+i*26,36+j*24,7,'fq')))+tx(95,134,'solid: close, passes energy fast','c sm')+
 box(220,20,170,96)+[[240,40],[300,84],[350,36],[262,96],[330,100],[370,64]].map(p=>ci(p[0],p[1],7,'fq')).join('')+tx(305,134,'gas: far apart, passes energy slowly','c sm'),'Conduction in gases');
FIGS["2.3.2|C1"]=sv(340,170,
 box(20,20,300,120)+rc(34,102,48,30,'fx',3,F('#B03A4E','.8'))+tx(58,122,'heater','c sm')+
 pa('M58 96C58 60 58 40 100 36','a th','marker-end="url(#ahA)"')+pa('M100 36H240','a th')+pa('M240 36C290 36 290 80 290 120','t th','marker-end="url(#ahT)"')+pa('M290 124C220 130 140 130 90 130','t th')+
 tx(170,26,'warm air rises','c sm')+tx(170,160,'cool air sinks and is heated','c s')+tx(250,76,'cooling','c sm'),'Convection currents');
FIGS["2.3.3|C2"]=sv(400,130,
 ci(50,60,26,'fa')+tx(50,64,'Sun','c s')+tx(205,40,'empty space (a vacuum)','c s')+
 ar(84,50,330,50,'a')+ar(84,66,330,66,'a')+ar(84,82,330,82,'a')+ci(358,66,24,'fl')+tx(358,70,'Earth','c s')+
 tx(205,112,'infrared radiation crosses a vacuum: no particles are needed','c s ac'),'Radiation through a vacuum');

/* ---- waves ---- */
FIGS["3.1 A|C5"]=sv(420,150,
 tx(100,12,'Transverse','c cap')+pa(sine(10,190,60,22,90),'a th')+ar(60,100,60,68,'t')+ar(60,100,60,132,'t')+ar(120,100,190,100,'a')+tx(150,92,'wave travels','c sm')+tx(30,142,'vibration at right angles to travel','s')+
 tx(320,12,'Longitudinal','c cap')+rep(24,i=>{const x=232+i*7.4+4.5*Math.sin(2*Math.PI*i/8);return ln(E(x),32,E(x),78,'t');})+ar(260,100,330,100,'a')+tx(296,92,'wave travels','c sm')+ar(300,112,340,112,'t')+ar(340,112,300,112,'t')+tx(310,136,'vibration along travel','c s'),'Transverse and longitudinal waves');
FIGS["3.1 A|C1"]=sv(380,120,
 pa(sine(10,360,50,18,100),'t th')+ci(60,32,6,'fa')+ar(60,22,60,8,'q')+ar(60,42,60,58,'q')+ar(220,100,320,100,'a')+tx(270,92,'energy travels','c s')+tx(60,86,'cork only bobs','c s ac')+tx(190,116,'a wave carries energy, not matter','c s'),'Waves transfer energy');
FIGS["3.2.1|C1"]=sv(340,184,
 ln(40,130,300,130,'l th')+rep(14,i=>ln(46+i*18,130,40+i*18,140))+ln(170,30,170,130,'q d')+tx(180,40,'normal','s')+
 ar(80,40,168,128,'a')+ar(172,128,260,40,'a')+tx(110,60,'incident','s')+tx(270,56,'reflected','s')+
 pa('M170 100A30 30 0 0 0 144 112','t')+pa('M170 100A30 30 0 0 1 196 112','t')+tx(148,98,'i','c s')+tx(194,98,'r','c s')+tx(170,154,'mirror','c s')+tx(170,174,'i = r','c b ac'),'Reflection');
FIGS["3.2.1|C3"]=FIGS["3.2.1|C1"];
FIGS["3.2.2|C1"]=sv(390,190,
 rc(30,90,280,80,'fl')+ln(170,10,170,170,'q d')+tx(180,20,'normal','s')+
 ar(80,20,168,90,'a')+ar(172,90,230,160,'a')+tx(60,52,'air','s')+tx(60,128,'glass','s')+
 pa('M170 62A28 28 0 0 0 142 72','t')+tx(146,60,'i','c s')+pa('M170 120A30 30 0 0 1 188 118','t')+tx(210,112,'r','s')+tx(260,60,'bends towards the','s')+tx(260,72,'normal in glass','s')+tx(260,84,'(slower)','s'),'Refraction');
FIGS["3.2.2|S7"]=sv(380,190,
 rc(30,90,320,80,'fl')+ln(160,10,160,170,'q d')+ar(80,10,158,88,'a')+ar(162,90,196,152,'a')+tx(70,40,'i = 45°','r s')+tx(212,130,'r = 28°','s')+tx(40,84,'air','s')+tx(40,110,'glass','s')+
 pa('M160 50A40 40 0 0 0 132 62','t')+pa('M160 130A40 40 0 0 1 178 126','t')+
 eq(280,40,'n = sin i ÷ sin r')+tx(280,58,'= sin 45° ÷ sin 28°','c s')+eq(280,76,'= 1.5'),'Refractive index');
FIGS["3.2.2|S6"]=FIGS["3.2.2|S7"];
FIGS["3.2.2|C4"]=sv(440,162,
 rc(10,70,420,80,'fl',0,F('#549B97','.25'))+ln(10,70,430,70,'l th')+tx(24,60,'air','s')+tx(24,92,'glass','s')+tx(24,104,'(slower)','sm')+
 ar(60,150,100,72,'t')+ar(100,72,150,26,'t')+tx(80,40,'i < c: refracts out','c sm')+
 ar(180,150,222,72,'a')+ar(222,72,290,70,'a')+tx(230,40,'i = c: along the edge','c sm')+
 ar(320,150,360,72,'t')+ar(360,72,400,150,'t')+tx(360,40,'i > c: total reflection','c sm'),'Critical angle');
FIGS["3.2.2|S8"]=sv(360,170,
 rc(20,80,320,80,'fl')+ln(180,10,180,160,'q d')+ln(20,80,340,80,'l th')+tx(34,72,'air','s')+tx(34,102,'glass','s')+
 ar(113,152,178,82,'a')+ar(182,80,300,80,'a')+pa('M180 118A38 38 0 0 1 154 120','t')+tx(166,112,'c','c s ac')+tx(250,70,'refracted along the surface','c sm')+
 eq(250,122,'n = 1 ÷ sin c')+tx(250,138,'= 1 ÷ sin 42° = 1.5','c s'),'Refractive index and critical angle');
FIGS["3.2.3|C2"]=sv(420,168,
 ln(10,84,410,84,'l')+pa('M210 20Q232 84 210 148Q188 84 210 20Z','fl')+ci(110,84,3,'fx')+ci(310,84,3,'fx')+tx(110,100,'F','c s')+tx(310,100,'F','c s')+
 ar(10,50,120,50,'a')+ln(120,50,210,50,'a')+ar(210,50,310,84,'a')+ar(10,118,120,118,'a')+ln(120,118,210,118,'a')+ar(210,118,310,84,'a')+
 dim(210,150,310,'focal length')+tx(60,76,'principal axis','c sm')+tx(310,70,'principal focus','c sm'),'Focal length and principal focus');
FIGS["3.2.3|S7"]=sv(420,184,
 ln(10,90,410,90,'l')+pa('M210 24Q232 90 210 156Q188 90 210 24Z','fl')+ci(130,90,3,'fx')+ci(290,90,3,'fx')+tx(130,108,'F','c s')+tx(290,108,'F','c s')+
 ar(170,90,170,62,'t')+tx(170,124,'object','c s')+
 ln(170,62,210,62,'a')+ar(210,62,360,114,'a')+ar(170,62,262,126,'a')+ln(210,62,130,34,'a d')+ln(170,62,130,34,'a d')+
 ar(130,90,130,36,'q','d')+tx(112,52,'image','r s')+ci(386,120,10,'l')+ci(386,120,3,'fx')+tx(386,146,'eye','c s')+
 tx(210,176,'object closer than F: virtual, upright, enlarged image','c s ac'),'Magnifying glass');
FIGS["3.2.3|C5"]=FIGS["3.2.3|S7"];
FIGS["3.2.4|C2"]=sv(420,100,
 rep(7,i=>rc(20+i*54,28,54,40,'fl',0,F(['#C0392B','#E67E22','#F1C40F','#2E8B57','#2874A6','#4B3B8F','#8E44AD'][i])))+
 ['red','orange','yellow','green','blue','indigo','violet'].map((n,i)=>tx(47+i*54,86,n,'c sm')).join('')+
 ar(20,16,398,16,'q')+tx(20,12,'long wavelength, low frequency','s')+tx(398,12,'short wavelength, high frequency','r s'),'Colours of the spectrum');
FIGS["3.3 A|C3"]=sv(520,200,
 [['radio','#4A4455'],['micro','#285369'],['infrared','#26465A'],['visible','#549B97'],['ultraviolet','#4A4455'],['X-ray','#231F31'],['gamma','#1A0F18']].map((p,i)=>rc(10+i*72,34,72,34,'fl',0,F(p[1],.55))+tx(46+i*72,56,p[0],'c sm')).join('')+
 ar(10,20,505,20,'q')+tx(10,14,'long wavelength, low frequency','s')+tx(505,14,'short wavelength, high frequency','r s')+
 [['TV, radio','communications'],['cooking,','satellites'],['remote','controls'],['seeing,','fibre optics'],['sterilising,','fluorescence'],['medical','images'],['sterilising,','cancer treatment']].map((p,i)=>tx(46+i*72,90,p[0],'c sm')+tx(46+i*72,102,p[1],'c sm')).join('')+
 tx(260,140,'All electromagnetic waves are transverse and travel at 3.0 × 10⁸ m / s in a vacuum','c s ac')+
 tx(260,160,'Harmful: microwaves heat tissue, infrared burns skin, UV damages skin and eyes,','c sm')+tx(260,172,'X-rays and gamma rays damage cells and cause cancer','c sm'),'Electromagnetic spectrum and uses');
FIGS["3.3 A|C2"]=sv(380,110,
 ar(30,24,340,24,'a')+tx(30,18,'radio','s')+ar(30,50,340,50,'a')+tx(30,44,'visible light','s')+ar(30,76,340,76,'a')+tx(30,70,'X-rays','s')+
 tx(190,102,'same speed in a vacuum: 3.0 × 10⁸ m / s','c s ac'),'Speed of electromagnetic waves');
FIGS["3.3 A|S6"]=FIGS["3.3 A|C2"];
FIGS["3.4 A|C2"]=sv(420,130,
 rc(10,36,24,44,'fl',2)+pa('M34 44L60 28V88L34 72Z','fl')+
 rep(30,i=>{const x=74+i*11+5*Math.sin(2*Math.PI*i/6);return ln(E(x),32,E(x),86,'t');})+
 tx(270,18,'compression','c sm')+tx(215,18,'','sm')+ar(60,110,200,110,'a')+tx(130,104,'sound travels','c sm')+ar(300,100,340,100,'t')+ar(340,100,300,100,'t')+tx(320,116,'air moves to and fro','c sm'),'Sound is a longitudinal wave');
FIGS["3.4 A|C3"]=sv(440,120,
 rc(20,30,90,34,'fl',0,F('#4A4455',.5))+tx(65,52,'infrasound','c sm')+rc(110,30,200,34,'fl',0,F('#549B97',.55))+tx(210,52,'human hearing','c s')+rc(310,30,110,34,'fl',0,F('#4A4455',.5))+tx(365,52,'ultrasound','c sm')+
 tx(110,82,'20 Hz','c s')+tx(310,82,'20 000 Hz','c s')+ln(110,64,110,72,'l')+ln(310,64,310,72,'l')+tx(210,104,'below 20 Hz: too low. Above 20 kHz: too high.','c s'),'Range of hearing');
FIGS["3.4 B|C9"]=FIGS["3.4 A|C3"];
FIGS["3.4 A|S11"]=sv(420,150,
 tx(10,30,'air','s')+rc(70,20,30,14,'fa',2)+tx(106,32,'330 m/s','s')+
 tx(10,70,'liquid','s')+rc(70,60,110,14,'ft',2)+tx(186,72,'1500 m/s','s')+
 tx(10,110,'solid','s')+rc(70,100,260,14,'fl',2)+tx(336,112,'5000 m/s','s')+tx(190,142,'sound travels fastest in solids: particles are closest','c s ac'),'Speed of sound in different media');
FIGS["3.4 A|C5"]=FIGS["3.4 A|S11"];
FIGS["3.4 A|C4"]=sv(360,170,
 pa('M130 120V40Q130 10 180 10Q230 10 230 40V120','l')+ln(110,120,250,120,'l th')+ci(180,80,8,'fa')+tx(180,98,'bell','c sm')+
 rep(7,i=>ci(150+((i*17)%60),50+((i*31)%50),1.8,'fx'))+tx(180,142,'pump removes the air','c s')+ar(250,120,300,120,'q')+tx(310,124,'to pump','s')+
 tx(180,160,'less air, quieter sound: none in a vacuum','c s ac'),'Sound needs a medium');
})();

/* data/figs15.js */
/* round 7: extra diagrams for chapters 4 to 6 (electricity, nuclear, space). Circuit parts follow the syllabus symbols. */
(()=>{
const F=(c,o)=>'style="fill:'+c+(o?';opacity:'+o:'')+'"';
const tri=(x,y,w,h,top,bl,br)=>pa('M'+(x+w/2)+' '+y+'L'+(x+w)+' '+(y+h)+'H'+x+'Z','fl')+ln(x+w*.22,y+h*.55,x+w*.78,y+h*.55,'l')+ln(x+w/2,y+h*.55,x+w/2,y+h,'l')+
 tx(x+w/2,y+h*.45,top,'c b')+tx(x+w*.3,y+h*.9,bl,'c b')+tx(x+w*.7,y+h*.9,br,'c b');
const eq=(x,y,t)=>tx(x,y,t,'c b ac');
/* symbols: horizontal wire at y, centred on x */
const RES=(x,y,t)=>rc(x-14,y-6,28,12,'l')+(t?tx(x,y-10,t,'c sm'):'');
const CELL=(x,y)=>ln(x-3,y-9,x-3,y+9,'l')+ln(x+3,y-5,x+3,y+5,'l th');
const MET=(x,y,t)=>ci(x,y,10,'l')+tx(x,y+4,t,'c s');
const LAMP=(x,y)=>ci(x,y,10,'l')+ln(x-7,y-7,x+7,y+7,'l')+ln(x-7,y+7,x+7,y-7,'l');
const W=(d)=>pa(d,'l');
const dot=(x,y)=>ci(x,y,2,'fx');

/* ---- electricity ---- */
FIGS["4.2.2|S5"]=sv(400,150,
 ln(20,60,250,60,'l th')+ln(135,36,135,84,'q d')+tx(135,28,'point in the wire','c sm')+
 rep(6,i=>ci(36+i*34,60,5,'fa'))+ar(30,98,230,98,'a')+tx(130,114,'charge Q flows in time t','c s')+
 tri(280,18,90,78,'Q','I','t')+tx(325,114,'Q = I t','c b ac')+eq(325,130,'12 C ÷ 4 s = 3 A')+tx(130,140,'1 A = 1 C / s','c s'),'Electric current');
FIGS["4.2.3|C1"]=sv(400,170,
 W('M110 40H70V126H110')+W('M250 40H290V126H250')+W('M110 126H250')+W('M110 40H165')+W('M195 40H250')+
 CELL(60,83)+ln(60,40,60,76,'l')+ln(60,90,60,126,'l')+
 LAMP(180,40)+tx(180,24,'lamp','c sm')+
 tx(60,150,'cell: e.m.f.','c s')+tx(60,164,'energy given to','c sm')+tx(60,175,'each coulomb','c sm')+
 tx(300,86,'p.d. across the lamp:','s')+tx(300,100,'energy transferred','s')+tx(300,112,'per coulomb','s')+eq(300,140,'V = W ÷ Q'),'E.m.f. and potential difference');
FIGS["4.2.3|C3"]=FIGS["4.2.3|C1"]; /* each drawing is shown once: this one on C3, the new one on C1 */
FIGS["4.2.4|C1"]=sv(420,162,
 W('M20 40H60')+W('M100 40H150')+RES(80,40,'R')+W('M20 40V110H150V40')+W('M20 40V75')+
 ln(14,75,26,75,'l')+ln(17,83,23,83,'l th')+W('M20 83V110')+
 MET(150,75,'A')+W('M150 40V65')+W('M150 85V110')+
 W('M80 40V12H110')+MET(110,12,'V')+tx(110,0,'','sm')+tx(80,60,'6 V','c s')+tx(168,78,'2 A','s')+
 tri(250,16,90,78,'V','I','R')+tx(295,112,'V = I R','c b ac')+eq(295,128,'R = 6 ÷ 2 = 3 Ω')+tx(300,148,'R = V ÷ I','c s'),'Resistance');
FIGS["4.2.5|C2"]=sv(420,150,
 W('M30 40H60')+W('M120 40H170')+LAMP(90,40)+W('M30 40V104H170V40')+tx(100,64,'12 V, 3 A','c s')+
 tri(230,16,90,78,'P','I','V')+tx(275,112,'P = I V','c b ac')+eq(275,128,'12 × 3 = 36 W'),'Electrical power');
FIGS["4.2.5|C3"]=sv(420,150,
 LAMP(70,50)+tx(70,80,'36 W lamp','c s')+ar(110,50,170,50,'a')+tx(140,40,'time 10 s','c s')+
 tx(300,34,'E = I V t','c b ac')+tx(300,54,'= 3 × 12 × 10','c s')+eq(300,74,'= 360 J')+tx(300,100,'also E = P t','c s')+tx(210,136,'energy transferred = power × time','c s'),'Electrical energy');
FIGS["4.2.5|C4"]=sv(420,140,
 rc(30,30,60,40,'fl',3)+tx(60,54,'2 kW','c s')+ar(100,50,160,50,'a')+tx(130,40,'3 hours','c s')+
 eq(290,40,'energy = 2 × 3 = 6 kW h')+tx(290,62,'cost = 6 × 30 c','c s')+eq(290,82,'= 180 c')+tx(210,124,'1 kW h = 1 kW for 1 hour','c s ac'),'Kilowatt-hour');
FIGS["4.3.2|C4"]=sv(380,150,
 W('M40 40H70')+W('M70 40V104H310V40H270')+RES(100,40,'3 Ω')+W('M114 40H150')+RES(180,40,'5 Ω')+W('M194 40H270')+RES(250,40,'')+
 W('M40 40V75')+ln(34,75,46,75,'l')+ln(37,83,43,83,'l th')+W('M40 83V104H70')+tx(250,62,'','sm')+
 eq(190,132,'R = R₁ + R₂ = 3 + 5 = 8 Ω'),'Resistors in series');
FIGS["4.3.2|S10"]=sv(420,180,
 W('M30 30H90V80')+W('M30 30V150H330V30H300')+W('M90 30H300')+
 W('M130 30V45')+RES(130,58,'')+W('M130 70V90')+W('M230 30V45')+RES(230,58,'')+W('M230 70V90')+
 W('M130 90H230')+W('M180 90V150')+W('M130 90V150')+tx(130,44,'','sm')+tx(112,62,'6 Ω','r s')+tx(212,62,'3 Ω','r s')+
 eq(210,172,'1 ÷ R = 1 ÷ 6 + 1 ÷ 3 = 1 ÷ 2, so R = 2 Ω'),'Resistors in parallel');
FIGS["4.3.2|C6"]=FIGS["4.3.2|S10"];
FIGS["4.3.2|S8"]=sv(420,150,
 ln(20,76,150,76,'l th')+ar(60,64,110,64,'a')+tx(40,60,'5 A','c s')+ln(150,76,230,36,'l th')+ln(150,76,230,116,'l th')+
 ar(180,52,206,40,'a')+tx(200,30,'2 A','c s')+ar(180,100,206,112,'a')+tx(200,126,'3 A','c s')+ln(230,36,330,36,'l th')+ln(230,116,330,116,'l th')+
 tx(250,90,'current in = current out','s')+eq(210,144,'I = I₁ + I₂: 5 A = 2 A + 3 A'),'Currents at a junction');
FIGS["4.3.2|S9"]=FIGS["4.3.2|S8"];FIGS["4.3.2|C5"]=FIGS["4.3.2|S8"];
FIGS["4.3.2|C3"]=sv(380,130,
 rep(3,i=>CELL(60+i*50,50)+ln(66+i*50,50,60+(i+1)*50-3,50,'l')+tx(60+i*50,34,'1.5 V','c sm'))+ln(20,50,57,50,'l')+ln(213,50,260,50,'l')+
 eq(190,96,'e.m.f. in series: 1.5 + 1.5 + 1.5 = 4.5 V')+tx(190,116,'cells connected in the same direction add','c s'),'Cells in series');
FIGS["4.3.3|S3"]=sv(420,170,
 W('M40 20V50')+RES(40,64,'')+W('M40 76V94')+RES(40,108,'')+W('M40 120V150')+tx(58,68,'R₁ = 6 Ω','s')+tx(58,112,'R₂ = 3 Ω','s')+
 W('M40 94H100')+tx(106,90,'V out','s')+ar(180,36,180,148,'q')+tx(190,40,'9 V in','s')+
 tx(250,60,'Vout = R₂ ÷ (R₁ + R₂) × Vin','c s')+eq(300,86,'= 3 ÷ 9 × 9 = 3 V')+tx(300,110,'the larger resistor','c sm')+tx(300,122,'gets the larger p.d.','c sm'),'Potential divider');
FIGS["4.3.3|C1"]=FIGS["4.3.3|S3"];
FIGS["4.5.6|C2"]=sv(440,170,
 rc(100,26,160,110,'fl',0)+rc(124,50,112,62,'l',0,'style="fill:var(--bg)"')+
 rep(7,i=>pa('M96 '+(46+i*10)+'h38','t th'))+rep(7,i=>pa('M226 '+(46+i*10)+'h38','a th'))+
 tx(50,84,'primary','c s')+tx(50,98,'Np turns','c sm')+tx(340,84,'secondary','c s')+tx(340,98,'Ns turns','c sm')+
 ln(20,50,96,50,'l')+ln(20,110,96,110,'l')+ln(264,50,320,50,'l')+ln(264,110,320,110,'l')+tx(36,40,'Vp','c s')+tx(300,40,'Vs','c s')+
 tx(180,20,'laminated iron core','c s')+tx(180,158,'Ns > Np: step-up.  Ns < Np: step-down.','c s ac'),'Transformer');
FIGS["4.5.6|S6"]=sv(440,190,
 rc(100,26,160,110,'fl',0)+rc(124,50,112,62,'l',0,'style="fill:var(--bg)"')+
 rep(7,i=>pa('M96 '+(46+i*10)+'h38','t th'))+rep(7,i=>pa('M226 '+(46+i*10)+'h38','a th'))+
 tx(36,84,'a.c. in','c s')+tx(344,84,'a.c. out','c s')+
 tx(180,86,'changing','c sm')+tx(180,98,'field','c sm')+
 tx(220,160,'1 a.c. makes a changing field in the core','c sm')+tx(220,172,'2 the field links the secondary coil and induces an a.c. e.m.f.','c sm'),'Transformer operation');
FIGS["4.5.6|C3"]=sv(420,150,
 rc(30,30,60,70,'fl',0)+rc(40,44,40,42,'l',0,'style="fill:var(--bg)"')+tx(60,64,'100','c s')+tx(60,76,'turns','c sm')+tx(60,24,'Vp = 12 V','c s')+
 tx(150,60,'Vp ÷ Vs = Np ÷ Ns','c b ac')+tx(150,80,'12 ÷ Vs = 100 ÷ 500','c s')+eq(150,100,'Vs = 60 V')+
 rc(250,30,60,70,'fl',0)+rc(260,44,40,42,'l',0,'style="fill:var(--bg)"')+tx(280,64,'500','c s')+tx(280,76,'turns','c sm')+tx(280,24,'Vs = 60 V','c s')+tx(360,66,'step-up','c s'),'Transformer equation');
FIGS["4.5.6|C4"]=sv(520,150,
 rc(10,50,60,40,'fl',3)+tx(40,74,'power','c sm')+tx(40,84,'station','c sm')+ar(70,70,100,70,'q')+rc(102,52,50,36,'fa',3)+tx(127,68,'step-up','c sm')+tx(127,80,'high V','c sm')+
 ln(160,70,330,70,'l')+rep(3,i=>ln(190+i*60,70,190+i*60,34,'l th')+ln(176+i*60,42,204+i*60,42,'l'))+tx(245,26,'high voltage cables: low current','c s ac')+
 rc(338,52,50,36,'ft',3)+tx(363,68,'step-down','c sm')+tx(363,80,'low V','c sm')+ar(388,70,420,70,'q')+rc(422,56,80,34,'fl',3)+tx(462,70,'homes and','c sm')+tx(462,82,'factories','c sm')+tx(260,120,'high voltage means low current in the cables, so less energy is lost as heat','c s'),'Power transmission');
FIGS["4.5.6|C5"]=FIGS["4.5.6|C4"];
FIGS["4.5.6|S7"]=sv(420,130,
 rc(30,36,50,50,'fl',3)+tx(55,56,'12 V','c s')+tx(55,72,'5 A','c s')+tx(55,100,'Ip Vp = 60 W','c s')+ar(90,60,150,60,'a')+tx(120,50,'power','c sm')+
 rc(160,36,50,50,'ft',3)+tx(185,56,'60 V','c s')+tx(185,72,'1 A','c s')+tx(185,100,'Is Vs = 60 W','c s')+
 eq(320,60,'IpVp = IsVs')+tx(320,82,'100 % efficient: power in = power out','c sm'),'Transformer power');
FIGS["4.5.6|S8"]=sv(420,130,
 tx(100,18,'cable resistance 1 Ω','c s')+ln(30,34,170,34,'l th')+tx(100,52,'I = 100 A','c s')+eq(100,72,'P = I²R = 10 000 W')+tx(100,92,'lost as heat','c s')+
 tx(310,18,'cable resistance 1 Ω','c s')+ln(240,34,380,34,'l th')+tx(310,52,'I = 1 A','c s')+eq(310,72,'P = I²R = 1 W')+tx(310,92,'lost as heat','c s')+tx(210,118,'a smaller current gives a much smaller loss','c s ac'),'Power loss in cables');

/* ---- nuclear physics ---- */
FIGS["5.1.2|C1"]=sv(400,190,
 ci(110,90,70,'l','fill="none" style="stroke-dasharray:3 5"')+ci(110,90,18,'fl')+
 [[104,84],[116,86],[108,96],[118,96],[104,94]].map((p,i)=>ci(p[0],p[1],5,i%2?'fq':'fa')).join('')+
 ci(110,20,5,'fx')+ci(40,114,5,'fx')+ci(172,118,5,'fx')+
 tx(110,180,'atom: electrons orbit the nucleus','c s')+
 ci(240,60,5,'fa')+tx(254,64,'proton (+1)','s')+ci(240,84,5,'fq')+tx(254,88,'neutron (0)','s')+ci(240,108,5,'fx')+tx(254,112,'electron (−1)','s')+tx(300,140,'nucleus holds protons','c sm')+tx(300,152,'and neutrons','c sm'),'Structure of the atom');
FIGS["5.1.2|C2"]=sv(380,120,
 [['proton','+1','1','fa'],['neutron','0','1','fq'],['electron','−1','1 ÷ 2000','fx']].map((p,i)=>ci(50+i*130,36,8,p[3])+tx(50+i*130,62,p[0],'c s')+tx(50+i*130,78,'charge '+p[1],'c s')+tx(50+i*130,94,'mass '+p[2],'c s')).join(''),'Particle charges');
FIGS["5.1.2|C3"]=sv(400,162,
 tx(80,70,'‹14,6›C','c b')+tx(80,22,'nuclide notation','c s ac')+
 tx(190,48,'A = nucleon number','s')+tx(190,60,'(protons + neutrons)','sm')+tx(190,82,'Z = proton number','s')+tx(190,94,'(protons)','sm')+
 eq(100,136,'neutrons = A − Z = 14 − 6 = 8'),'Nuclide notation');
FIGS["5.1.2|C5"]=sv(430,162,
 [['‹12,6›C',6,6],['‹13,6›C',6,7],['‹14,6›C',6,8]].map((p,i)=>{const x=70+i*140;return ci(x,56,26,'fl')+rep(6,k=>ci(E(x-12+(k%3)*12),E(44+Math.floor(k/3)*10),4,'fa'))+rep(p[2],k=>ci(E(x-14+(k%4)*9),E(70+Math.floor(k/4)*8-8),3.4,'fq'))+tx(x,106,p[0],'c b')+tx(x,124,'6 protons, '+p[2]+' neutrons','c sm');}).join('')+tx(215,148,'same proton number, different neutron number: isotopes','c s ac'),'Isotopes of carbon');
FIGS["5.2.3|S4"]=sv(440,150,
 tx(70,16,'alpha α','c cap')+tx(70,40,'emits 2p + 2n','c s')+tx(70,60,'A falls by 4','c s')+tx(70,76,'Z falls by 2','c s')+
 tx(220,16,'beta β−','c cap')+tx(220,40,'a neutron becomes','c s')+tx(220,52,'a proton + electron','c s')+tx(220,70,'A same','c s')+tx(220,86,'Z rises by 1','c s')+
 tx(370,16,'gamma γ','c cap')+tx(370,40,'energy only','c s')+tx(370,60,'A same','c s')+tx(370,76,'Z same','c s')+tx(220,128,'only the nucleus changes. The atom stays neutral.','c s ac'),'Effect of decay on the nucleus');
FIGS["5.2.3|S5"]=sv(440,150,
 tx(10,20,'alpha decay','s ac')+tx(10,44,'‹238,92›U  →  ‹234,90›Th  +  ‹4,2›He','b')+tx(10,70,'the nucleon numbers add up: 238 = 234 + 4','s')+tx(10,82,'the proton numbers add up: 92 = 90 + 2','s')+
 tx(10,108,'beta decay','s ac')+tx(10,132,'‹14,6›C  →  ‹14,7›N  +  ‹0,−1›e','b')+tx(250,132,'electron emitted','s'),'Decay equations');
FIGS["5.2.1|C3"]=sv(400,150,
 pa('M30 56H150Q170 56 170 76Q170 96 150 96H30Z','fl')+ln(14,76,30,76,'l')+rc(180,48,60,56,'fl',4)+tx(210,70,'counter','c sm')+tx(210,88,'12 / s','c b')+ln(170,76,180,76,'l')+
 ar(10,24,70,60,'q')+tx(10,18,'ionising radiation','s')+tx(100,120,'Geiger-Müller tube','c sm')+tx(290,70,'count rate in','s')+tx(290,84,'counts / s or','s')+tx(290,98,'counts / min','s'),'Radiation detector');
FIGS["5.2.1|C4"]=FIGS["5.2.1|C3"];
FIGS["5.1.2|S6"]=sv(440,162,
 tx(110,14,'Fission','c cap')+ci(40,60,16,'fl')+ar(10,60,22,60,'q')+ar(60,60,84,36,'a')+ci(98,34,9,'fq')+ar(60,64,84,88,'a')+ci(98,92,9,'fq')+ar(54,68,70,110,'q')+tx(110,138,'one large nucleus splits,','c sm')+tx(110,150,'releasing energy','c sm')+
 tx(330,14,'Fusion','c cap')+ci(280,50,8,'fq')+ci(280,86,8,'fq')+ar(292,56,330,68,'q')+ar(292,82,330,70,'q')+ci(346,68,14,'fa')+ar(362,68,396,68,'a')+tx(350,138,'two small nuclei join,','c sm')+tx(350,150,'releasing energy','c sm'),'Fission and fusion');

/* ---- space ---- */
FIGS["6.1.1|S4"]=sv(380,170,
 ci(100,84,6,'fa')+ci(100,84,56,'l','fill="none" style="stroke-dasharray:4 4"')+ci(156,84,8,'fl')+ar(100,84,150,84,'q')+tx(126,76,'r','c s')+ar(156,74,156,50,'a')+tx(170,52,'v','s')+
 tx(100,160,'one orbit takes time T','c s')+eq(280,60,'v = 2πr ÷ T')+tx(280,80,'distance = 2πr','c s')+tx(280,96,'(circumference)','c sm')+tx(280,114,'time = T','c s'),'Orbital speed');
FIGS["6.1.1|C3"]=sv(340,150,
 ci(100,76,16,'fl')+tx(100,80,'Earth','c sm')+ci(100,76,54,'l','fill="none" style="stroke-dasharray:3 4"')+ci(154,76,6,'fq')+
 tx(250,60,'Moon orbits the Earth','c s')+tx(250,76,'in about one month','c s')+tx(250,100,'Earth orbits the Sun','c s')+tx(250,116,'in one year','c s'),'Orbit times');
FIGS["6.2.3|S7"]=sv(340,196,
 gax(40,140,260,110,'distance d','speed v')+pa('M40 140L270 40','a th')+ci(210,66,3.5,'fx')+ci(120,100,3.5,'fx')+ci(240,53,3.5,'fx')+
 tx(60,70,'gradient = H₀','s ac')+eq(180,184,'v = H₀ d: further galaxies move away faster'),'Hubble law');
FIGS["6.2.3|C3"]=sv(420,130,
 tx(8,18,'lab','s')+rc(70,8,340,14,'fl',0,F('#E2E3D5'))+[130,190,250,320].map(x=>ln(x,8,x,22,'q')).join('')+
 tx(8,58,'galaxy','s')+rc(70,48,340,14,'fl',0,F('#E2E3D5'))+[160,220,280,350].map(x=>ln(x,48,x,62,'a')).join('')+
 ar(130,36,160,36,'t')+ar(190,36,220,36,'t')+ar(250,36,280,36,'t')+ar(320,36,350,36,'t')+
 tx(210,92,'every line shifts to longer wavelength: red-shift','c s ac')+tx(210,108,'the galaxy is moving away from us','c s'),'Red-shift');
FIGS["6.2.3|C4"]=sv(500,166,
 ci(90,66,44,'fl')+[[70,50],[100,40],[60,80],[110,76],[84,98],[96,58]].map(p=>ci(p[0],p[1],3,'fa')).join('')+tx(90,128,'earlier','c s')+
 ar(150,66,190,66,'q')+tx(170,58,'expands','c sm')+
 ci(290,66,76,'fl')+[[250,40],[300,28],[232,86],[324,76],[266,116],[292,62]].map(p=>ci(p[0],p[1],3,'fa')).join('')+tx(290,160,'later','c s')+
 tx(385,48,'every galaxy','s')+tx(385,60,'moves away from','s')+tx(385,72,'every other','s'),'Expanding Universe');
FIGS["6.2.2|S2"]=sv(420,110,
 ci(30,50,12,'fa')+tx(30,76,'star','c sm')+ar(46,50,330,50,'a')+ci(350,50,10,'fl')+tx(350,76,'Earth','c sm')+
 tx(190,40,'light travels for 1 year','c s')+eq(190,100,'1 light-year = 9.5 × 10¹⁵ m'),'Light-year');
FIGS["6.1.2 B|C4"]=sv(400,120,
 ci(40,50,18,'fa')+tx(40,54,'Sun','c s')+ar(66,50,306,50,'a')+ci(330,50,8,'fl')+tx(330,72,'Earth','c sm')+
 tx(190,40,'d = 1.5 × 10¹¹ m,  c = 3.0 × 10⁸ m / s','c s')+eq(190,100,'t = d ÷ c = 500 s (about 8 minutes)'),'Light travel time');
})();

/* data/figs16.js */
/* round 7: circuit diagrams redrawn with a helper that places syllabus symbols on closed wires */
(()=>{
const tri=(x,y,w,h,top,bl,br)=>pa('M'+(x+w/2)+' '+y+'L'+(x+w)+' '+(y+h)+'H'+x+'Z','fl')+ln(x+w*.22,y+h*.55,x+w*.78,y+h*.55,'l')+ln(x+w/2,y+h*.55,x+w/2,y+h,'l')+
 tx(x+w/2,y+h*.45,top,'c b')+tx(x+w*.3,y+h*.9,bl,'c b')+tx(x+w*.7,y+h*.9,br,'c b');
const eq=(x,y,t)=>tx(x,y,t,'c b ac');
const GAP={res:14,cell:4,lamp:10,amm:10,volt:10};
/* part at (x,y) on a wire that runs horizontally (h) or vertically (v) */
const part=(t,x,y,o,lab)=>{
 if(t==='res')return (o==='h'?rc(x-14,y-6,28,12,'l'):rc(x-6,y-14,12,28,'l'))+(lab?(o==='h'?tx(x,y-11,lab,'c sm'):tx(x+10,y+3,lab,'s')):'');
 if(t==='cell')return o==='h'?ln(x-3,y-9,x-3,y+9,'l')+ln(x+3,y-5,x+3,y+5,'l th'):ln(x-9,y-3,x+9,y-3,'l')+ln(x-5,y+3,x+5,y+3,'l th');
 const c=ci(x,y,10,'l');
 if(t==='lamp')return c+ln(x-7,y-7,x+7,y+7,'l')+ln(x-7,y+7,x+7,y-7,'l')+(lab?(o==='h'?tx(x,y-14,lab,'c sm'):tx(x+14,y+3,lab,'s')):'');
 return c+tx(x,y+4,t==='amm'?'A':'V','c s')+(lab?(o==='h'?tx(x,y-14,lab,'c sm'):tx(x+14,y+3,lab,'s')):'');};
/* wire from (x1,y1) to (x2,y2) with parts at fractions */
const run=(x1,y1,x2,y2,ps)=>{const o=y1===y2?'h':'v',len=o==='h'?x2-x1:y2-y1,dir=len<0?-1:1;let g='',cur=0;
 (ps||[]).slice().sort((a,b)=>a.f-b.f).forEach(p=>{const at=Math.abs(len)*p.f,gp=GAP[p.t];const sx=o==='h'?x1+dir*(at-gp):x1,sy=o==='h'?y1:y1+dir*(at-gp);
  g+=pa('M'+(o==='h'?x1+dir*cur:x1)+' '+(o==='h'?y1:y1+dir*cur)+'L'+sx+' '+sy,'l');cur=at+gp;
  g+=part(p.t,o==='h'?x1+dir*at:x1,o==='h'?y1:y1+dir*at,o,p.l);});
 return g+pa('M'+(o==='h'?x1+dir*cur:x1)+' '+(o==='h'?y1:y1+dir*cur)+'L'+x2+' '+y2,'l');};
/* closed loop with parts on each side */
const loop=(x0,y0,x1,y1,s)=>run(x0,y0,x1,y0,s.top)+run(x1,y0,x1,y1,s.right)+run(x1,y1,x0,y1,s.bottom)+run(x0,y1,x0,y0,s.left);
const J=(x,y)=>ci(x,y,2.2,'fx');

FIGS["4.2.3|C1"]=sv(440,200,
 loop(50,30,240,110,{top:[{t:'lamp',f:.5,l:'lamp'}],left:[{t:'cell',f:.5}]})+
 tx(30,150,'cell','s ac')+tx(30,164,'e.m.f. = energy','s')+tx(30,177,'given to each coulomb','s')+tx(30,190,'E = W ÷ Q','s ac')+
 tx(250,150,'lamp','s ac')+tx(250,164,'p.d. = energy transferred','s')+tx(250,177,'to the lamp by each coulomb','s')+tx(250,190,'V = W ÷ Q','s ac')+tx(340,64,'both in volts (V)','c s'),'E.m.f. and potential difference');
/* the circuit drawing of 4.2.3 C1 is shown once, on its own block */
FIGS["4.2.4|C1"]=sv(430,150,
 loop(30,50,180,120,{top:[{t:'res',f:.5,l:'R'}],left:[{t:'cell',f:.5}],right:[{t:'amm',f:.5}]})+
 pa('M80 50V22H93','l')+part('volt',105,22,'h')+pa('M117 22H130V50','l')+J(80,50)+J(130,50)+
 tx(105,76,'6 V','c s')+tx(196,88,'2 A','s')+
 tri(250,22,90,78,'V','I','R')+tx(295,118,'V = I R','c b ac')+eq(295,134,'R = 6 ÷ 2 = 3 Ω'),'Resistance');
FIGS["4.2.5|C2"]=sv(420,162,
 loop(30,30,180,100,{top:[{t:'lamp',f:.5}],left:[{t:'cell',f:.5}]})+tx(105,66,'12 V, 3 A','c s')+
 tri(240,20,90,78,'P','I','V')+tx(285,116,'P = I V','c b ac')+eq(285,132,'12 × 3 = 36 W'),'Electrical power');
FIGS["4.3.2|C4"]=sv(380,150,
 loop(30,40,330,110,{top:[{t:'res',f:.3,l:'R₁ = 3 Ω'},{t:'res',f:.7,l:'R₂ = 5 Ω'}],left:[{t:'cell',f:.5}]})+
 tx(180,80,'same current through both','c s')+eq(190,140,'R = R₁ + R₂ = 3 + 5 = 8 Ω'),'Resistors in series');
FIGS["4.3.2|S10"]=sv(420,180,
 run(40,30,300,30,[])+run(300,30,300,130,[])+run(300,130,40,130,[])+run(40,130,40,30,[{t:'cell',f:.5}])+
 run(130,30,130,130,[{t:'res',f:.5,l:'6 Ω'}])+run(220,30,220,130,[{t:'res',f:.5,l:'3 Ω'}])+J(130,30)+J(130,130)+J(220,30)+J(220,130)+
 eq(210,160,'1 ÷ R = 1 ÷ 6 + 1 ÷ 3 = 1 ÷ 2, so R = 2 Ω')+tx(350,80,'smaller than','c sm')+tx(350,92,'either resistor','c sm'),'Resistors in parallel');
FIGS["4.3.2|C6"]=FIGS["4.3.2|S10"];
FIGS["4.3.2|C3"]=sv(380,140,
 loop(40,40,320,100,{top:[{t:'cell',f:.25,l:'1.5 V'},{t:'cell',f:.5,l:'1.5 V'},{t:'cell',f:.75,l:'1.5 V'}],bottom:[{t:'lamp',f:.5}]})+
 eq(180,128,'e.m.f. in series: 1.5 + 1.5 + 1.5 = 4.5 V'),'Cells in series');
FIGS["4.3.3|S3"]=sv(440,190,
 run(90,30,210,30,[])+run(210,30,210,160,[{t:'cell',f:.5}])+run(210,160,90,160,[])+
 run(90,30,90,160,[{t:'res',f:.3,l:'R₁ = 6 Ω'},{t:'res',f:.7,l:'R₂ = 3 Ω'}])+J(90,95)+ln(90,95,40,95,'l')+ci(40,95,3,'l')+tx(36,86,'Vout','r s')+
 tx(160,95,'Vin 9 V','c s')+tx(320,60,'Vout = R₂ ÷ (R₁ + R₂) × Vin','c s')+eq(320,84,'= 3 ÷ 9 × 9 = 3 V')+tx(320,112,'the larger resistor gets','c sm')+tx(320,124,'the larger share of the p.d.','c sm'),'Potential divider');
FIGS["4.3.3|C1"]=FIGS["4.3.3|S3"];
})();

/* data/figs17.js */
/* round 8: angle arcs that start on the normal and stop on the ray; reflection and refraction redrawn */
(()=>{
const unit=(x,y)=>{const l=Math.hypot(x,y);return[x/l,y/l];};
const arcP=(cx,cy,R,a,b)=>{const x1=cx+R*a[0],y1=cy+R*a[1],x2=cx+R*b[0],y2=cy+R*b[1];const cr=a[0]*b[1]-a[1]*b[0];
 return 'M'+x1.toFixed(1)+' '+y1.toFixed(1)+'A'+R+' '+R+' 0 0 '+(cr>0?1:0)+' '+x2.toFixed(1)+' '+y2.toFixed(1);};
const lab=(cx,cy,Rl,a,b,t)=>{const m=unit(a[0]+b[0],a[1]+b[1]);return tx(E(cx+Rl*m[0]),E(cy+Rl*m[1]+3),t,'c s');};
const E=n=>Math.round(n*10)/10;
const up=[0,-1],dn=[0,1];

/* reflection: mirror at y 130, normal at x 170 */
const incB=unit(-90,-90),refF=unit(90,-90);
const REF=sv(340,184,
 ln(40,130,300,130,'l th')+rep(14,i=>ln(46+i*18,130,40+i*18,140))+ln(170,30,170,130,'q d')+tx(180,40,'normal','s')+
 ar(80,40,170,130,'a')+ar(170,130,260,40,'a')+tx(110,60,'incident','s')+tx(270,56,'reflected','s')+
 pa(arcP(170,130,26,up,incB),'t')+pa(arcP(170,130,26,up,refF),'t')+lab(170,130,40,up,incB,'i')+lab(170,130,40,up,refF,'r')+
 tx(170,156,'mirror','c s')+tx(170,172,'i = r','c b ac'),'Reflection');
FIGS["3.2.1|C1"]=REF;FIGS["3.2.1|C3"]=REF;

/* refraction at a flat boundary, y 90, normal at x 170 */
const inB=unit(-90,-70),rfF=unit(60,70);
FIGS["3.2.2|C1"]=sv(390,190,
 rc(30,90,280,80,'fl')+ln(170,10,170,170,'q d')+tx(180,20,'normal','s')+
 ar(80,20,170,90,'a')+ar(170,90,230,160,'a')+tx(60,52,'air','s')+tx(60,128,'glass','s')+
 pa(arcP(170,90,28,up,inB),'t')+lab(170,90,42,up,inB,'i')+pa(arcP(170,90,28,dn,rfF),'t')+lab(170,90,44,dn,rfF,'r')+
 tx(260,60,'bends towards the','s')+tx(260,72,'normal in glass','s')+tx(260,84,'(slower)','s'),'Refraction');
/* convection: one clean loop, heater below the left side */
FIGS["2.3.2|C1"]=sv(340,180,
 rc(20,14,300,134,'l',10,'style="opacity:.5"')+
 pa('M80 118V46H240V118H80Z','t th')+
 ar(80,92,80,66,'a')+ar(124,46,160,46,'a')+ar(240,72,240,98,'a')+ar(190,118,130,118,'a')+
 tx(160,66,'warm air rises','c sm')+tx(160,96,'cooler air sinks','c sm')+
 rc(26,108,40,26,'fa',3)+tx(46,125,'heater','c sm')+
 tx(170,168,'convection current: the fluid goes round the loop','c s'),'Convection currents');

/* refraction with numbers: i = 45 deg, r = 28 deg; surface y 90, normal x 160 */
const iB=unit(-80,-80),rF=unit(Math.sin(28*Math.PI/180),Math.cos(28*Math.PI/180));
FIGS["3.2.2|S7"]=sv(380,190,
 rc(30,90,320,80,'fl')+ln(160,10,160,170,'q d')+tx(170,20,'normal','s')+
 ar(80,10,160,90,'a')+ar(160,90,192.9,151.8,'a')+tx(40,84,'air','s')+tx(40,110,'glass','s')+
 pa(arcP(160,90,28,up,iB),'t')+lab(160,90,43,up,iB,'i')+pa(arcP(160,90,28,dn,rF),'t')+lab(160,90,44,dn,rF,'r')+
 tx(110,28,'i = 45°','s')+tx(228,130,'r = 28°','s')+
 tx(290,60,'n = sin i ÷ sin r','c b ac')+tx(290,78,'= sin 45° ÷ sin 28°','c s')+tx(290,96,'= 1.5','c b ac'),'Refractive index');
FIGS["3.2.2|S6"]=FIGS["3.2.2|S7"];
/* critical angle in glass: ray inside glass meets the top surface (y 80) at normal x 180 */
const cB=unit(-Math.sin(42*Math.PI/180),Math.cos(42*Math.PI/180));
FIGS["3.2.2|S8"]=sv(360,170,
 rc(20,80,320,80,'fl')+ln(180,10,180,160,'q d')+ln(20,80,340,80,'l th')+tx(34,72,'air','s')+tx(34,102,'glass','s')+
 ar(119.8,146.9,180,80,'a')+ar(180,80,300,80,'a')+pa(arcP(180,80,34,dn,cB),'t')+lab(180,80,48,dn,cB,'c')+
 tx(250,70,'refracted along the surface','c sm')+tx(250,122,'n = 1 ÷ sin c','c b ac')+tx(250,138,'= 1 ÷ sin 42° = 1.5','c s'),'Critical angle');

/* converging and diverging lenses */
const lensC=(x,h)=>pa('M'+x+' '+(100-h)+'Q'+(x+18)+' 100 '+x+' '+(100+h)+'Q'+(x-18)+' 100 '+x+' '+(100-h)+'Z','fl');
const lensD=(x,h)=>pa('M'+(x-10)+' '+(100-h)+'Q'+(x+2)+' 100 '+(x-10)+' '+(100+h)+'H'+(x+10)+'Q'+(x-2)+' 100 '+(x+10)+' '+(100-h)+'Z','fl');
const FP=(x,t)=>ci(x,100,2.6,'fx')+tx(x,116,t,'c s');
const objA=(x,y)=>ar(x,100,x,y,'t');
const CONV=sv(400,170,
 ln(10,100,390,100,'l')+lensC(210,48)+FP(130,'F')+FP(290,'F')+FP(50,'2F')+FP(370,'2F')+
 objA(30,60)+tx(30,134,'object','c s')+
 ln(30,60,210,60,'a')+ar(210,60,354,132,'a')+ar(30,60,210,100,'a')+ar(210,100,354,132,'a')+
 ar(354,100,354,132,'t')+tx(354,150,'real image','c s')+tx(200,164,'converging lens: object beyond 2F gives a real, inverted, smaller image','c s ac'),'Converging lens');
const DIV=sv(400,170,
 ln(10,100,390,100,'l')+lensD(210,48)+FP(130,'F')+FP(290,'F')+
 objA(40,60)+tx(40,134,'object','c s')+
 ln(40,60,210,60,'a')+ar(210,60,330,0,'a')+ln(210,60,130,100,'a d')+
 ar(40,60,210,100,'a')+ar(210,100,330,128,'a')+ln(210,100,155.6,86,'a d')+
 ar(155.6,100,155.6,87,'t','d')+tx(155,150,'virtual image','c s')+tx(200,164,'diverging lens: always a virtual, upright, smaller image','c s ac'),'Diverging lens');
FIGS["3.2.3|C4"]=CONV+DIV;
/* sight correction: schematic eyes. Lens, rays and eye share the axis y 90 */
const lensCv=(x,cy,h)=>pa('M'+x+' '+(cy-h)+'Q'+(x+14)+' '+cy+' '+x+' '+(cy+h)+'Q'+(x-14)+' '+cy+' '+x+' '+(cy-h)+'Z','fl');
const lensDv=(x,cy,h)=>pa('M'+(x-9)+' '+(cy-h)+'Q'+(x+1)+' '+cy+' '+(x-9)+' '+(cy+h)+'H'+(x+9)+'Q'+(x-1)+' '+cy+' '+(x+9)+' '+(cy-h)+'Z','fl');
const eyeS=()=>ci(210,90,52,'l','fill="none"')+pa('M252.6 60.2A52 52 0 0 1 252.6 119.8','t th')+lensCv(178,90,20)+tx(268,94,'retina','s')+ln(100,90,100,90,'l');
FIGS["3.2.3|S8"]=sv(420,170,
 tx(190,14,'Short sight: a diverging lens spreads the rays a little','c cap')+eyeS()+lensDv(60,90,30)+
 ln(8,76,60,76,'a')+ln(8,90,60,90,'a')+ln(8,104,60,104,'a')+ln(60,76,178,72,'a')+ln(60,90,178,90,'a')+ln(60,104,178,108,'a')+
 ar(178,72,252.6,90,'a')+ar(178,90,252.6,90,'a')+ar(178,108,252.6,90,'a')+tx(60,140,'diverging','c sm')+tx(60,152,'lens','c sm')+tx(210,160,'rays meet on the retina','c sm'),'Correcting short sight')+
 sv(420,170,
 tx(190,14,'Long sight: a converging lens bends the rays in','c cap')+eyeS()+lensCv(60,90,30)+
 ln(8,90,60,90,'a')+ln(8,90,60,74,'a')+ln(8,90,60,106,'a')+ln(60,74,178,80,'a')+ln(60,90,178,90,'a')+ln(60,106,178,100,'a')+
 ar(178,80,252.6,90,'a')+ar(178,90,252.6,90,'a')+ar(178,100,252.6,90,'a')+tx(60,140,'converging','c sm')+tx(60,152,'lens','c sm')+tx(210,160,'rays meet on the retina','c sm'),'Correcting long sight');
/* convection with the heater centred: warm side crimson, cool side teal */
FIGS["2.3.2|C1"]=sv(340,180,
 rc(20,14,300,134,'l',10,'style="opacity:.5"')+
 pa('M80 104V40H160','a th')+pa('M160 40H240V104H80','t th')+
 ar(80,86,80,60,'a')+ar(124,40,160,40,'a')+ar(200,40,236,40,'t')+ar(240,66,240,92,'t')+ar(190,104,130,104,'t')+
 tx(120,66,'warm air rises','c sm')+tx(190,86,'cooler air sinks','c sm')+
 rc(58,109,44,18,'l',0)+ln(69,109,69,127,'l')+ln(80,109,80,127,'l')+ln(91,109,91,127,'l')+tx(80,140,'heater','c sm')+
 tx(170,168,'convection current: the fluid goes round the loop','c s'),'Convection currents');
})();

/* data/figs18.js */
/* Round 11 (s24, s25, w24, w25 pass): new figure for 1.7.3 S4 (solar output depends on the Sun and the weather). */
FIGS["1.7.3|S4"]=sv(340,190,
 gax(40,160,270,130,'time of day','output')+
 '<path class="l" fill="none" stroke-width="2.2" d="M46 158 C 80 158, 100 158, 120 150 C 150 120, 170 60, 200 56 C 220 54, 230 120, 250 150 C 258 156, 262 158, 270 158"/>'+
 '<path class="l" fill="none" stroke-width="2.2" stroke-dasharray="5 4" d="M46 158 C 80 158, 100 158, 120 150 C 150 120, 165 96, 185 96 C 200 96, 215 112, 230 118 C 240 124, 256 150, 270 158"/>'+
 tx(120,22,'solid: sunny day','s')+tx(120,36,'dashed: cloudy day','s')+tx(70,178,'night: no output','s')+
 tx(300,150,'day','s'),'Solar panel output over one day: zero at night, lower when cloudy');

/* data/edits.js: the notes use the model mark scheme answers, written as standalone sentences, in place of wording written without them. */
function EBLK(num,id){const s=Object.keys(SLIDES).map(k=>SLIDES[k]).reduce((a,b)=>a.concat(b),[]).find(x=>x.num===num);return s&&(s.blocks||[]).find(b=>b.id===id);}
function EADD(num,id,arr){const b=EBLK(num,id);if(!b){console.warn('edit target missing',num,id);return;}b.bullets=(b.bullets||[]).concat(arr);}
function ESET(num,id,arr){const b=EBLK(num,id);if(!b){console.warn('edit target missing',num,id);return;}b.bullets=arr;}

/* the cards for nuclear fuel and solar use the mark scheme answers (m23 P42 Q9, m26 P32 Q3, s26 P42 Q10; examiner report m23 P12 Q10). Fossil fuels, wind, hydroelectric, tides and geothermal have no mark scheme answers, so they keep the notes' own answers. */
ESET("1.7.3","C2",[
 "Renewable: solar, wind, waves, tides, hydroelectric, geothermal, biofuels. Non-renewable: fossil fuels, nuclear fuel.",
 {
  "cards": [
   {
    "h": "Fossil fuels",
    "adv": [
     "Reliable.",
     "Large scale."
    ],
    "dis": [
     "Produce carbon dioxide, which causes global warming.",
     "Produce other pollution.",
     "A gas-fired power station produces the greatest atmospheric pollution for each unit of energy generated."
    ]
   },
   {
    "h": "Nuclear fuel",
    "adv": [
     "It gives a continuous supply of energy, available 24 hours a day.",
     "It is not affected by the weather or by wind strength, and it does not depend on the Sun shining.",
     "It produces large amounts of energy.",
     "It produces relatively small amounts of atmospheric pollution."
    ],
    "dis": [
     "Its resources are finite, because nuclear fuel is not renewable.",
     "It is expensive and difficult to build, and expensive and difficult to decommission.",
     "There is a danger if any radiation leaks.",
     "It produces hazardous, radioactive waste, which is difficult to store and must be stored for a long time."
    ]
   },
   {
    "h": "Solar",
    "adv": [
     "Solar energy is a renewable energy source.",
     "A solar panel can be used anywhere there is sunlight, so it is portable.",
     "It does not produce greenhouse gases, so it does not contribute to global warming.",
     "It causes no atmospheric pollution."
    ],
    "dis": [
     "The energy output is small.",
     "It works only when there is sunlight."
    ]
   },
   {
    "h": "Wind",
    "adv": [
     "Renewable.",
     "No polluting gases."
    ],
    "dis": [
     "Not reliable. Needs wind.",
     "Output from one unit is small."
    ]
   },
   {
    "h": "Hydroelectric",
    "adv": [
     "Reliable.",
     "Quick to start."
    ],
    "dis": [
     "Floods land.",
     "Destroys habitats."
    ]
   },
   {
    "h": "Tides",
    "adv": [
     "Reliable.",
     "Predictable."
    ],
    "dis": [
     "Only on some coasts.",
     "Affects habitats."
    ]
   },
   {
    "h": "Geothermal",
    "adv": [
     "Reliable."
    ],
    "dis": [
     "Only in some places."
    ]
   }
  ]
 },
 "§ Give a specific answer. Environmentally friendly or eco-friendly is too vague. Say, for example, it does not produce greenhouse gases.",
 "Wind and solar energy are renewable. They do not burn fossil fuels, and so they produce no greenhouse gases when they generate electricity."
]);

/* points taken from the mark schemes of the questions linked to each block */
EADD("1.1 A","C1",["§ Top-pan balance, for an accurate reading: zero or tare the balance before the measurement, place the measuring cylinder on the centre of the balance, and subtract the mass reading taken before the cylinder was placed on the balance."]);
EADD("1.1 A","C3",["§ Timing a pendulum: start the stopwatch when the bob is released, or when it passes a certain point on its swing, and stop the timer when the bob returns to its original position. Place a pin or vertical marker at the lowest point of the swing, where the bob moves fastest, to count the oscillations and give more accurate timing. Time at least 10 swings, divide the time for n complete oscillations by n, and describe one complete oscillation. Repeat and take an average of the results."]);
EADD("1.1 B","S5",["§ Vectors: force, weight, acceleration, momentum, electric field strength and gravitational field strength."]);
EADD("1.1 B","S7",["§ Find the direction of the resultant with trigonometry, for example tan θ = 3.5 ÷ 2.5, or measure it on a scale diagram. On a scale diagram, draw the correct vector triangle or rectangle and show the resultant vector with an arrow."]);
EADD("1.3","C1",["§ Weight is a gravitational force: the attraction of the Earth, or another planet, on an object."]);
EADD("1.7.1","C2",["§ A burning candle: the chemical store of the candle decreases, energy is transferred by radiation (light and infrared waves), and the thermal store of the surroundings increases."]);
EADD("1.8","C2",["§ Wide tyres have a large contact area, so they exert less pressure on the ground and are less likely to sink into soft ground."]);
EADD("2.1.2","C3",["§ When the piston pushes the gas into a smaller volume, the particles are closer together, so there are more collisions per unit area with the walls of the cylinder, and the pressure increases. Pressure = force ÷ area."]);
EADD("2.3.3","C3",["§ Infrared radiation from the Sun reaches the Earth through space and the atmosphere. A black surface is a good absorber of infrared, so it absorbs thermal energy. The energy then passes through a copper pipe by conduction."]);
EADD("2.3.4","C1",["§ Controls in a cooling experiment: use the same volume of water, the same material, thickness, surface area and shape of beaker, and the same room temperature, or another named environmental condition."]);
EADD("3.1 A","C5",["§ In a transverse water wave, the particles vibrate (oscillate) at right angles to the direction of propagation."]);
EADD("3.3 A","C3",["§ Excessive exposure to gamma rays can cause mutation or damage to cells in the body."]);
EADD("4.2.4","C2",["§ Students may not obtain the same readings because it is difficult to position the crocodile clip accurately, the connection made by the crocodile clip is inconsistent, or the resistance wire is not uniform."]);
EADD("4.3.1","S2",["§ A d.c. power supply, a lamp and a thermistor in series make a complete series circuit. When the temperature increases, the resistance of the thermistor decreases, so the resistance of the circuit decreases and there is a greater current in the lamp. The lamp becomes brighter, because there is a greater p.d. across it."]);
EADD("4.5.1","C2",["§ Two coils, P and Q: when switch S is closed, there is a current in coil P, so coil P has a changing magnetic field. The magnetic field from P links with, or cuts, coil Q, so an e.m.f. (a voltage, or a current) is induced in coil Q."]);
EADD("4.5.5","S2",["§ At the vertical position the turning effect is zero, so the coil can stop, overshoot and come back, or vibrate about the vertical. Past the vertical the turning effect reverses.","§ The split-ring commutator reverses the current every half turn, so the coil rotates continuously in the same direction. The brushes keep the current flowing, and the current can change direction without the wires getting tangled."]);
EADD("4.5.6","C1",["§ A step-up transformer has two coils of copper wire, wrapped around a soft iron core. It has more turns on the secondary coil than on the primary coil."]);
EADD("6.1.1","C1",["§ The Earth orbits the Sun once in about 365¼ days. The orbit is almost circular. It is an ellipse."]);
EADD("6.1.1","S4",["§ The orbit is not exactly circular. The distance from the Sun varies, and the Sun's gravitational pull varies, so r is an average value."]);
EADD("6.2.2","S2",["§ A light-year is the distance travelled by light in the vacuum of space in one year."]);


/* General Tips and Alternative to Practical, as built by the notes site */
const TIPS={"ch":[{"n":"tips","tips":true,"base":"#tips","t":"General Tips","sections":[{"id":"T0","lab":"Exam","t":"Exam technique from the examiner reports","points":2,"built":true},{"id":"T2","lab":"Grades","t":"Grade thresholds: mean of all sessions","points":1,"built":true},{"id":"T3","lab":"Formulae","t":"Formula sheet","points":1,"built":true},{"id":"T4","lab":"Components","t":"Electrical components sheet","points":1,"built":true},{"id":"T5","lab":"Units","t":"Symbols and units","points":1,"built":true}]},{"n":"ap","tips":true,"base":"#ap","t":"Alternative to Practical","sections":[{"id":"AP0","lab":"AP1","t":"Practical skills and tricks","points":2,"built":true},{"id":"AP1","lab":"AP2","t":"Investigation and planning","points":2,"built":true},{"id":"AP3","lab":"AP4","t":"Measuring and density","points":4,"built":true},{"id":"AP4","lab":"AP5","t":"Forces: moments, pendulum, springs","points":5,"built":true},{"id":"AP5","lab":"AP6","t":"Temperature and cooling","points":6,"built":true},{"id":"AP6","lab":"AP7","t":"Light and sound","points":3,"built":true},{"id":"AP7","lab":"AP8","t":"Electricity","points":5,"built":true}]}],"slides":{"T0":[{"num":"1.","title":"Calculations","blocks":[{"name":"Show every step","bullets":["Write the equation in symbols, rearrange it, substitute with units, then give the answer with a unit. Each step can earn a C mark even if the final answer is wrong.","Examiners could not give credit for arithmetic slips or calculator misreads when no working was shown.","Write digits clearly. Examiners saw confusion between 1 and 7, 4 and 7, 6 and 0, 9 and 0, and 4 and 9."]},{"name":"Rearranging equations","bullets":["Rearranging was the most common weakness in 2026 on the Extended papers. Typical errors: force ÷ distance for work, V ÷ I for power, f ÷ v for wavelength, I × V ÷ t for energy.","Practise making every symbol the subject: v = fλ, so λ = v ÷ f and f = v ÷ λ."]},{"name":"Units and conversions","bullets":["Change to base units first: mA to A, kW to W, minutes to seconds, cm to m.","Example from 2026: 1.0 minute must be 60 s. Using 1 s gave the wrong answer, 120 J, instead of 7200 J.","If a question asks for kW h or km / h, keep that unit. Do not change to J or m / s."]},{"name":"Significant figures and standard form","bullets":["Data is usually given to 2 significant figures, so give answers to 2 significant figures unless told otherwise.","Round, do not cut off: 0.0139 becomes 0.014, 5782 becomes 5800, 7.66 becomes 7.7.","For numbers smaller than 1, count significant figures from the first non-zero digit. 0.014 has 2 significant figures and 3 decimal places.","Do not round in the middle of a calculation. Keep full calculator values until the end.","Check powers of ten: 10⁸ ÷ 10²⁰ = 10⁻¹²."]},{"name":"Use g = 9.8 N / kg","bullets":["Use g = 9.8 N / kg or 9.8 m / s². If you use 10, write that you use 10."]}]},{"num":"2.","title":"Definitions and explanations","blocks":[{"name":"Give precise definitions","bullets":["Learn the syllabus wording. Examples that lost marks in 2026: mass as a measure of weight, weight as gravity, r as distance from the Sun instead of orbital radius, T as time for one revolution instead of time for one orbit.","Define with per unit: current is charge per unit time, density is mass per unit volume, pressure is force per unit area."]},{"name":"Answer the exact question","bullets":["Do not repeat the stem. Example: saying the clips are attracted to the electromagnet does not explain why.","Do not add a second answer that contradicts the first, such as real and virtual. A contradiction cancels the mark.","Do not give a true but irrelevant fact. Example: wavelength increases so frequency decreases does not name redshift."]},{"name":"Be specific, not vague","bullets":["Environmentally friendly or eco-friendly is too vague. Say no greenhouse gases or renewable.","Say average kinetic energy of the particles, not just kinetic energy.","Say white is a good reflector of radiation, not just white reflects.","Say what heats up: the resistors or wires, not just heating.","A hazard is a danger to a person, such as electrocution or fire, not a fault such as the laptop not charging."]},{"name":"Multiple-choice technique","bullets":["Read all four options before you choose. Cross out the options you know are wrong.","Write out the equation and rearrange it on the question paper for numerical items.","In 2026, the less well answered items were often ones where options were spread evenly, which shows guessing. Direction rules, such as force at right angles to both current and field, remove two options at once."]}]}],"T2":[{"num":"3.","title":"Grade thresholds: mean of all uploaded sessions","blocks":[{"name":"How to read this","bullets":["Each value is the minimum raw mark for the grade. The mean is the average of that boundary over all sessions that have a value.","Thresholds change each session. Use the mean as a guide only.","Grades shown are 9 to 4 of the 0972 (9 to 1) syllabus. Means use the June sessions only, because the November files do not list Papers 22, 42 or 62.","Sessions loaded: June 2026, June 2025, June 2024, June 2023."]},{"name":"Component and syllabus thresholds","bullets":[],"raw":"<div class=\"gtw\"><table class=\"sheet gt\"><colgroup><col><col></colgroup><tr><th>0972 (9 to 1) · Paper 22 · Extended multiple choice · out of 40</th><th>Mean</th></tr><tr><td>Grade 9</td><td class=\"f\">33</td></tr><tr><td>Grade 8</td><td class=\"f\">29.3</td></tr><tr><td>Grade 7</td><td class=\"f\">26.3</td></tr><tr><td>Grade 6</td><td class=\"f\">23.3</td></tr><tr><td>Grade 5</td><td class=\"f\">20.3</td></tr><tr><td>Grade 4</td><td class=\"f\">18</td></tr></table></div><div style=\"height:14px\"></div><div class=\"gtw\"><table class=\"sheet gt\"><colgroup><col><col></colgroup><tr><th>0972 (9 to 1) · Paper 42 · Extended theory · out of 80</th><th>Mean</th></tr><tr><td>Grade 9</td><td class=\"f\">57.3</td></tr><tr><td>Grade 8</td><td class=\"f\">52.5</td></tr><tr><td>Grade 7</td><td class=\"f\">46.3</td></tr><tr><td>Grade 6</td><td class=\"f\">38.3</td></tr><tr><td>Grade 5</td><td class=\"f\">30.8</td></tr><tr><td>Grade 4</td><td class=\"f\">21.5</td></tr></table></div><div style=\"height:14px\"></div><div class=\"gtw\"><table class=\"sheet gt\"><colgroup><col><col></colgroup><tr><th>0972 (9 to 1) · Paper 62 · Alternative to practical · out of 40</th><th>Mean</th></tr><tr><td>Grade 9</td><td class=\"f\">34.8</td></tr><tr><td>Grade 8</td><td class=\"f\">32.3</td></tr><tr><td>Grade 7</td><td class=\"f\">30.5</td></tr><tr><td>Grade 6</td><td class=\"f\">27.5</td></tr><tr><td>Grade 5</td><td class=\"f\">24.5</td></tr><tr><td>Grade 4</td><td class=\"f\">22.3</td></tr></table></div><div style=\"height:14px\"></div><div class=\"gtw\"><table class=\"sheet gt\"><colgroup><col><col></colgroup><tr><th>0972 (9 to 1) · Extended syllabus (Papers 22, 42, 62) · out of 200</th><th>Mean</th></tr><tr><td>Grade 9</td><td class=\"f\">155.8</td></tr><tr><td>Grade 8</td><td class=\"f\">141.8</td></tr><tr><td>Grade 7</td><td class=\"f\">127.8</td></tr><tr><td>Grade 6</td><td class=\"f\">110.3</td></tr><tr><td>Grade 5</td><td class=\"f\">93</td></tr><tr><td>Grade 4</td><td class=\"f\">76.3</td></tr></table></div>"}]}],"T3":[{"num":"4.","title":"Formula sheet","blocks":[{"name":"How to use this sheet","bullets":["Taken from the Cambridge IGCSE Physics 0625 syllabus for 2026 to 2028. One block for each chapter. A copy of each block sits at the end of its chapter.","The syllabus number shows where each equation is taught. Extended candidates need every equation. Core candidates should check the syllabus for the equations that are Extended only."]},{"name":"Chapter 1: Motion, forces and energy","bullets":[],"raw":"<table class=\"sheet\"><tr><th>Topic</th><th>Quantity</th><th>Equation</th><th>Syllabus</th></tr><tr><td>Motion</td><td>speed</td><td><span class=\"eq\">v = s / t</span></td><td>1.2</td></tr><tr><td>Motion</td><td>average speed</td><td><span class=\"eq\">average speed = total distance ÷ total time</span></td><td>1.2</td></tr><tr><td>Motion</td><td>acceleration</td><td><span class=\"eq\">a = Δv / Δt</span></td><td>1.2</td></tr><tr><td>Motion</td><td>weight and field strength</td><td><span class=\"eq\">g = W / m (so W = mg)</span></td><td>1.3</td></tr><tr><td>Motion</td><td>density</td><td><span class=\"eq\">ρ = m / V</span></td><td>1.4</td></tr><tr><td>Motion</td><td>spring constant</td><td><span class=\"eq\">k = F / x</span></td><td>1.5.1</td></tr><tr><td>Motion</td><td>resultant force</td><td><span class=\"eq\">F = ma</span></td><td>1.5.1</td></tr><tr><td>Motion</td><td>moment of a force</td><td><span class=\"eq\">moment = F × d</span></td><td>1.5.2</td></tr><tr><td>Motion</td><td>momentum</td><td><span class=\"eq\">p = mv</span></td><td>1.6</td></tr><tr><td>Motion</td><td>impulse</td><td><span class=\"eq\">impulse = FΔt = Δ(mv)</span></td><td>1.6</td></tr><tr><td>Motion</td><td>force and momentum</td><td><span class=\"eq\">F = Δp / Δt</span></td><td>1.6</td></tr><tr><td>Energy</td><td>kinetic energy</td><td><span class=\"eq\">Eₖ = ½mv²</span></td><td>1.7.1</td></tr><tr><td>Energy</td><td>gravitational potential energy change</td><td><span class=\"eq\">ΔEₚ = mgΔh</span></td><td>1.7.1</td></tr><tr><td>Energy</td><td>work done</td><td><span class=\"eq\">W = Fd = ΔE</span></td><td>1.7.2</td></tr><tr><td>Energy</td><td>power</td><td><span class=\"eq\">P = W / t = ΔE / t</span></td><td>1.7.4</td></tr><tr><td>Energy</td><td>efficiency</td><td><span class=\"eq\">efficiency (%) = useful output ÷ total input × 100%</span></td><td>1.7.3</td></tr><tr><td>Pressure</td><td>pressure</td><td><span class=\"eq\">p = F / A</span></td><td>1.8</td></tr><tr><td>Pressure</td><td>pressure in a liquid</td><td><span class=\"eq\">Δp = ρgΔh</span></td><td>1.8</td></tr></table>"},{"name":"Chapter 2: Thermal physics","bullets":[],"raw":"<table class=\"sheet\"><tr><th>Topic</th><th>Quantity</th><th>Equation</th><th>Syllabus</th></tr><tr><td>Thermal</td><td>temperature</td><td><span class=\"eq\">T (K) = θ (°C) + 273</span></td><td>2.1.3</td></tr><tr><td>Thermal</td><td>gas at constant temperature</td><td><span class=\"eq\">pV = constant</span></td><td>2.1.3</td></tr><tr><td>Thermal</td><td>specific heat capacity</td><td><span class=\"eq\">c = ΔE / (mΔθ)</span></td><td>2.2.2</td></tr></table>"},{"name":"Chapter 3: Waves","bullets":[],"raw":"<table class=\"sheet\"><tr><th>Topic</th><th>Quantity</th><th>Equation</th><th>Syllabus</th></tr><tr><td>Waves</td><td>wave speed</td><td><span class=\"eq\">v = fλ</span></td><td>3.1</td></tr><tr><td>Waves</td><td>reflection</td><td><span class=\"eq\">angle i = angle r</span></td><td>3.2.1</td></tr><tr><td>Waves</td><td>refractive index</td><td><span class=\"eq\">n = sin i / sin r</span></td><td>3.2.2</td></tr><tr><td>Waves</td><td>critical angle</td><td><span class=\"eq\">n = 1 / sin c</span></td><td>3.2.2</td></tr></table>"},{"name":"Chapter 4: Electricity and magnetism","bullets":[],"raw":"<table class=\"sheet\"><tr><th>Topic</th><th>Quantity</th><th>Equation</th><th>Syllabus</th></tr><tr><td>Electricity</td><td>current</td><td><span class=\"eq\">I = Q / t</span></td><td>4.2.2</td></tr><tr><td>Electricity</td><td>e.m.f. and p.d.</td><td><span class=\"eq\">E = W / Q and V = W / Q</span></td><td>4.2.3</td></tr><tr><td>Electricity</td><td>resistance</td><td><span class=\"eq\">R = V / I</span></td><td>4.2.4</td></tr><tr><td>Electricity</td><td>electrical power</td><td><span class=\"eq\">P = IV</span></td><td>4.2.5</td></tr><tr><td>Electricity</td><td>electrical energy</td><td><span class=\"eq\">E = IVt</span></td><td>4.2.5</td></tr><tr><td>Electricity</td><td>cost of energy</td><td><span class=\"eq\">cost = energy in kW h × price per kW h</span></td><td>4.2.5</td></tr><tr><td>Electricity</td><td>resistors in series</td><td><span class=\"eq\">R = R₁ + R₂ + …</span></td><td>4.3.2</td></tr><tr><td>Electricity</td><td>resistors in parallel</td><td><span class=\"eq\">1 / R = 1 / R₁ + 1 / R₂</span></td><td>4.3.2</td></tr><tr><td>Electricity</td><td>potential divider</td><td><span class=\"eq\">R₁ / R₂ = V₁ / V₂</span></td><td>4.3.3</td></tr><tr><td>Electricity</td><td>transformer</td><td><span class=\"eq\">Vp / Vs = Np / Ns</span></td><td>4.5.6</td></tr><tr><td>Electricity</td><td>100% efficient transformer</td><td><span class=\"eq\">IpVp = IsVs</span></td><td>4.5.6</td></tr><tr><td>Electricity</td><td>power loss in cables</td><td><span class=\"eq\">P = I²R</span></td><td>4.5.6</td></tr></table>"},{"name":"Chapter 5: Nuclear physics","bullets":[],"raw":"<table class=\"sheet\"><tr><th>Topic</th><th>Quantity</th><th>Equation</th><th>Syllabus</th></tr><tr><td>Nuclear</td><td>neutrons in a nucleus</td><td><span class=\"eq\">neutrons = A − Z</span></td><td>5.1.2</td></tr></table>"},{"name":"Chapter 6: Space physics","bullets":[],"raw":"<table class=\"sheet\"><tr><th>Topic</th><th>Quantity</th><th>Equation</th><th>Syllabus</th></tr><tr><td>Space</td><td>orbital speed</td><td><span class=\"eq\">v = 2πr / T</span></td><td>6.1.1</td></tr><tr><td>Space</td><td>Hubble constant</td><td><span class=\"eq\">H₀ = v / d</span></td><td>6.2.3</td></tr><tr><td>Space</td><td>age of the Universe (estimate)</td><td><span class=\"eq\">d / v = 1 / H₀</span></td><td>6.2.3</td></tr></table>"},{"name":"Constants and key facts","bullets":[],"raw":"<table class=\"sheet\"><tr><th>Constant or fact</th><th>Value</th></tr><tr><td>Acceleration of free fall / field strength near Earth</td><td class=\"f\">g = 9.8 m / s² = 9.8 N / kg</td></tr><tr><td>Speed of electromagnetic waves in a vacuum</td><td class=\"f\">3.0 × 10⁸ m / s</td></tr><tr><td>Speed of sound in air</td><td class=\"f\">330 – 350 m / s</td></tr><tr><td>Melting and boiling points of water</td><td class=\"f\">0 °C and 100 °C</td></tr><tr><td>One light-year</td><td class=\"f\">9.5 × 10¹⁵ m</td></tr><tr><td>Hubble constant</td><td class=\"f\">H₀ = 2.2 × 10⁻¹⁸ per second</td></tr></table>"}]}],"T4":[{"num":"5.","title":"Electrical components sheet","blocks":[{"name":"How to use this sheet","bullets":["Redrawn from the electrical symbols list in the syllabus. All symbols belong to Chapter 4. Learn to draw and read all of them. A copy sits at the end of Chapter 4."]},{"name":"Chapter 4: Sources, switches and connections","bullets":[],"raw":"<div class=\"sym\"><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"cell\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"52\" y2=\"23\"/><line class=\"l\" x1=\"64\" y1=\"23\" x2=\"125\" y2=\"23\"/><line class=\"l\" x1=\"52\" y1=\"8\" x2=\"52\" y2=\"38\"/><rect class=\"fx\" x=\"63\" y=\"15\" width=\"3\" height=\"16\" rx=\"0\" /></svg><span>cell</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"battery of cells\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"40\" y2=\"23\"/><line class=\"l\" x1=\"88\" y1=\"23\" x2=\"125\" y2=\"23\"/><line class=\"l\" x1=\"40\" y1=\"8\" x2=\"40\" y2=\"38\"/><rect class=\"fx\" x=\"51\" y=\"15\" width=\"3\" height=\"16\" rx=\"0\" /><line class=\"l\" x1=\"66\" y1=\"8\" x2=\"66\" y2=\"38\"/><rect class=\"fx\" x=\"77\" y=\"15\" width=\"3\" height=\"16\" rx=\"0\" /></svg><span>battery of cells</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"power supply\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"40\" y2=\"23\"/><line class=\"l\" x1=\"90\" y1=\"23\" x2=\"125\" y2=\"23\"/><circle class=\"fx\" cx=\"40\" cy=\"23\" r=\"3\" /><circle class=\"fx\" cx=\"90\" cy=\"23\" r=\"3\" /><text class=\"c\" x=\"65\" y=\"26\">supply</text></svg><span>power supply</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"d.c. power supply\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"40\" y2=\"23\"/><line class=\"l\" x1=\"90\" y1=\"23\" x2=\"125\" y2=\"23\"/><circle class=\"fx\" cx=\"40\" cy=\"23\" r=\"3\" /><circle class=\"fx\" cx=\"90\" cy=\"23\" r=\"3\" /><text class=\"c\" x=\"28\" y=\"14\">+</text><text class=\"c\" x=\"102\" y=\"14\">−</text></svg><span>d.c. power supply</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"a.c. power supply\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"40\" y2=\"23\"/><line class=\"l\" x1=\"90\" y1=\"23\" x2=\"125\" y2=\"23\"/><circle class=\"fx\" cx=\"40\" cy=\"23\" r=\"3\" /><circle class=\"fx\" cx=\"90\" cy=\"23\" r=\"3\" /><path class=\"l\" d=\"M52 23L53.5 20.9L55 19L56.5 17.7L58 17L59.5 17.2L61 18.1L62.5 19.6L64 21.6L65.5 23.7L67 25.8L68.5 27.5L70 28.6L71.5 29L73 28.6L74.5 27.5L76 25.8L77.5 23.7\" /></svg><span>a.c. power supply</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"switch\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"35\" y2=\"23\"/><line class=\"l\" x1=\"95\" y1=\"23\" x2=\"125\" y2=\"23\"/><circle class=\"fx\" cx=\"35\" cy=\"23\" r=\"3\" /><circle class=\"fx\" cx=\"95\" cy=\"23\" r=\"3\" /><line class=\"l\" x1=\"35\" y1=\"23\" x2=\"88\" y2=\"6\"/></svg><span>switch</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"earth or ground\"><line class=\"l\" x1=\"65\" y1=\"2\" x2=\"65\" y2=\"24\"/><line class=\"l\" x1=\"45\" y1=\"24\" x2=\"85\" y2=\"24\"/><line class=\"l\" x1=\"52\" y1=\"31\" x2=\"78\" y2=\"31\"/><line class=\"l\" x1=\"59\" y1=\"38\" x2=\"71\" y2=\"38\"/></svg><span>earth or ground</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"junction of conductors\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"125\" y2=\"23\"/><line class=\"l\" x1=\"65\" y1=\"5\" x2=\"65\" y2=\"42\"/><circle class=\"fx\" cx=\"65\" cy=\"23\" r=\"4\" /></svg><span>junction of conductors</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"fuse\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"38\" y2=\"23\"/><line class=\"l\" x1=\"92\" y1=\"23\" x2=\"125\" y2=\"23\"/><rect class=\"l\" x=\"38\" y=\"16\" width=\"54\" height=\"14\" rx=\"0\" /><line class=\"l\" x1=\"38\" y1=\"23\" x2=\"92\" y2=\"23\"/></svg><span>fuse</span></div></div>"},{"name":"Chapter 4: Resistors and sensors","bullets":[],"raw":"<div class=\"sym\"><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"fixed resistor\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"35\" y2=\"23\"/><line class=\"l\" x1=\"95\" y1=\"23\" x2=\"125\" y2=\"23\"/><rect class=\"l\" x=\"35\" y=\"14\" width=\"60\" height=\"18\" rx=\"0\" /></svg><span>fixed resistor</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"variable resistor\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"35\" y2=\"23\"/><line class=\"l\" x1=\"95\" y1=\"23\" x2=\"125\" y2=\"23\"/><rect class=\"l\" x=\"35\" y=\"14\" width=\"60\" height=\"18\" rx=\"0\" /><line class=\"l \" x1=\"30\" y1=\"42\" x2=\"100\" y2=\"4\" marker-end=\"url(#ah)\"/></svg><span>variable resistor</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"thermistor\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"35\" y2=\"23\"/><line class=\"l\" x1=\"95\" y1=\"23\" x2=\"125\" y2=\"23\"/><rect class=\"l\" x=\"35\" y=\"14\" width=\"60\" height=\"18\" rx=\"0\" /><path class=\"l\" d=\"M28 42H48L82 4\" /></svg><span>thermistor</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"light-dependent resistor\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"35\" y2=\"23\"/><line class=\"l\" x1=\"95\" y1=\"23\" x2=\"125\" y2=\"23\"/><rect class=\"l\" x=\"35\" y=\"14\" width=\"60\" height=\"18\" rx=\"0\" /><line class=\"l \" x1=\"38\" y1=\"2\" x2=\"52\" y2=\"13\" marker-end=\"url(#ah)\"/><line class=\"l \" x1=\"52\" y1=\"0\" x2=\"66\" y2=\"11\" marker-end=\"url(#ah)\"/></svg><span>light-dependent resistor</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"heater\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"32\" y2=\"23\"/><line class=\"l\" x1=\"98\" y1=\"23\" x2=\"125\" y2=\"23\"/><rect class=\"l\" x=\"32\" y=\"8\" width=\"66\" height=\"30\" rx=\"0\" /><line class=\"l\" x1=\"48.5\" y1=\"8\" x2=\"48.5\" y2=\"38\"/><line class=\"l\" x1=\"65\" y1=\"8\" x2=\"65\" y2=\"38\"/><line class=\"l\" x1=\"81.5\" y1=\"8\" x2=\"81.5\" y2=\"38\"/></svg><span>heater</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"potential divider\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"35\" y2=\"23\"/><line class=\"l\" x1=\"95\" y1=\"23\" x2=\"125\" y2=\"23\"/><rect class=\"l\" x=\"35\" y=\"14\" width=\"60\" height=\"18\" rx=\"0\" /><line class=\"l \" x1=\"65\" y1=\"2\" x2=\"65\" y2=\"14\" marker-end=\"url(#ah)\"/></svg><span>potential divider</span></div></div>"},{"name":"Chapter 4: Lamps, meters, machines and diodes","bullets":[],"raw":"<div class=\"sym\"><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"lamp\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"50\" y2=\"23\"/><line class=\"l\" x1=\"80\" y1=\"23\" x2=\"125\" y2=\"23\"/><circle class=\"l\" cx=\"65\" cy=\"23\" r=\"10\" /><line class=\"l\" x1=\"58\" y1=\"16\" x2=\"72\" y2=\"30\"/><line class=\"l\" x1=\"58\" y1=\"30\" x2=\"72\" y2=\"16\"/></svg><span>lamp</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"motor\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"48\" y2=\"23\"/><line class=\"l\" x1=\"82\" y1=\"23\" x2=\"125\" y2=\"23\"/><circle class=\"l\" cx=\"65\" cy=\"23\" r=\"17\" /><text class=\"c\" x=\"65\" y=\"26\">M</text><path class=\"l\" d=\"M58 31v2.5h14v-2.5\" /></svg><span>motor</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"generator\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"48\" y2=\"23\"/><line class=\"l\" x1=\"82\" y1=\"23\" x2=\"125\" y2=\"23\"/><rect class=\"l\" x=\"48\" y=\"6\" width=\"34\" height=\"34\" rx=\"0\" /><text class=\"c\" x=\"65\" y=\"28\">G</text></svg><span>generator</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"ammeter\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"48\" y2=\"23\"/><line class=\"l\" x1=\"82\" y1=\"23\" x2=\"125\" y2=\"23\"/><circle class=\"l\" cx=\"65\" cy=\"23\" r=\"17\" /><text class=\"c\" x=\"65\" y=\"29\">A</text></svg><span>ammeter</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"voltmeter\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"48\" y2=\"23\"/><line class=\"l\" x1=\"82\" y1=\"23\" x2=\"125\" y2=\"23\"/><circle class=\"l\" cx=\"65\" cy=\"23\" r=\"17\" /><text class=\"c\" x=\"65\" y=\"29\">V</text></svg><span>voltmeter</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"diode\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"50\" y2=\"23\"/><line class=\"l\" x1=\"84\" y1=\"23\" x2=\"125\" y2=\"23\"/><path class=\"l\" d=\"M50 8V38L82 23Z\" /><line class=\"l\" x1=\"84\" y1=\"8\" x2=\"84\" y2=\"38\"/></svg><span>diode</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"light-emitting diode\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"50\" y2=\"23\"/><line class=\"l\" x1=\"84\" y1=\"23\" x2=\"125\" y2=\"23\"/><path class=\"l\" d=\"M50 14V40L82 27Z\" /><line class=\"l\" x1=\"84\" y1=\"14\" x2=\"84\" y2=\"40\"/><line class=\"l \" x1=\"70\" y1=\"16\" x2=\"82\" y2=\"4\" marker-end=\"url(#ah)\"/><line class=\"l \" x1=\"80\" y1=\"20\" x2=\"92\" y2=\"8\" marker-end=\"url(#ah)\"/></svg><span>light-emitting diode</span></div></div>"},{"name":"Chapter 4: Coils and magnetic components","bullets":[],"raw":"<div class=\"sym\"><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"transformer\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"25\" y2=\"23\"/><line class=\"l\" x1=\"105\" y1=\"23\" x2=\"125\" y2=\"23\"/><path class=\"l\" d=\"M25 23a7 7 0 0 1 14 0a7 7 0 0 1 14 0\" /><path class=\"l\" d=\"M77 23a7 7 0 0 1 14 0a7 7 0 0 1 14 0\" /><line class=\"l\" x1=\"60\" y1=\"6\" x2=\"60\" y2=\"40\"/><line class=\"l\" x1=\"70\" y1=\"6\" x2=\"70\" y2=\"40\"/></svg><span>transformer</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"magnetising coil\"><line class=\"l\" x1=\"5\" y1=\"23\" x2=\"34\" y2=\"23\"/><line class=\"l\" x1=\"96\" y1=\"23\" x2=\"125\" y2=\"23\"/><path class=\"l\" d=\"M34 23a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0\" /></svg><span>magnetising coil</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"relay coil\"><line class=\"l\" x1=\"65\" y1=\"1\" x2=\"65\" y2=\"45\"/><rect class=\"fl\" x=\"46\" y=\"16\" width=\"38\" height=\"14\" rx=\"0\" /></svg><span>relay coil</span></div><div><svg viewBox=\"0 0 130 46\" width=\"130\" role=\"img\" aria-label=\"electric bell\"><path class=\"l\" d=\"M47 24A18 18 0 0 1 83 24Z\" /><line class=\"l\" x1=\"58\" y1=\"24\" x2=\"58\" y2=\"44\"/><line class=\"l\" x1=\"72\" y1=\"24\" x2=\"72\" y2=\"44\"/></svg><span>electric bell</span></div></div>"}]}],"T5":[{"num":"6.","title":"Symbols and units","blocks":[{"name":"Symbols and units for physical quantities","bullets":["From the syllabus list. Use the usual symbol in equations and give the unit in every numerical answer."],"raw":"<table class=\"sheet\"><tr><th>Quantity</th><th>Symbol</th><th>Usual units</th></tr><tr><td>length</td><td class=\"f\">l, h, d, s, x</td><td>km, m, cm, mm</td></tr><tr><td>area</td><td class=\"f\">A</td><td>m², cm²</td></tr><tr><td>volume</td><td class=\"f\">V</td><td>m³, cm³, dm³</td></tr><tr><td>weight</td><td class=\"f\">W</td><td>N</td></tr><tr><td>mass</td><td class=\"f\">m, M</td><td>kg, g</td></tr><tr><td>mass</td><td class=\"f\">m, M</td><td>mg</td></tr><tr><td>time</td><td class=\"f\">t</td><td>h, min, s</td></tr><tr><td>time</td><td class=\"f\">t</td><td>ms, µs</td></tr><tr><td>density</td><td class=\"f\">ρ</td><td>g / cm³, kg / m³</td></tr><tr><td>speed</td><td class=\"f\">u, v</td><td>km / h, m / s, cm / s</td></tr><tr><td>acceleration</td><td class=\"f\">a</td><td>m / s²</td></tr><tr><td>acceleration of free fall</td><td class=\"f\">g</td><td>m / s²</td></tr><tr><td>force</td><td class=\"f\">F</td><td>N</td></tr><tr><td>gravitational field strength</td><td class=\"f\">g</td><td>N / kg</td></tr><tr><td>spring constant</td><td class=\"f\">k</td><td>N / m, N / cm</td></tr><tr><td>momentum</td><td class=\"f\">p</td><td>kg m / s</td></tr><tr><td>impulse</td><td class=\"f\"></td><td>N s</td></tr><tr><td>moment of a force</td><td class=\"f\"></td><td>N m</td></tr><tr><td>work done</td><td class=\"f\">W</td><td>J, kJ, MJ</td></tr><tr><td>energy</td><td class=\"f\">E</td><td>J, kJ, MJ, kW h</td></tr><tr><td>power</td><td class=\"f\">P</td><td>W, kW, MW</td></tr><tr><td>pressure</td><td class=\"f\">p</td><td>N / m², N / cm²</td></tr><tr><td>pressure</td><td class=\"f\">p</td><td>Pa</td></tr><tr><td>temperature</td><td class=\"f\">θ, T</td><td>°C, K</td></tr><tr><td>specific heat capacity</td><td class=\"f\">c</td><td>J / (g °C), J / (kg °C)</td></tr><tr><td>frequency</td><td class=\"f\">f</td><td>Hz, kHz</td></tr><tr><td>wavelength</td><td class=\"f\">λ</td><td>m, cm</td></tr><tr><td>wavelength</td><td class=\"f\">λ</td><td>nm</td></tr><tr><td>focal length</td><td class=\"f\">f</td><td>m, cm</td></tr><tr><td>angle of incidence, reflection, refraction, critical angle</td><td class=\"f\">i, r, r, c</td><td>degree (°)</td></tr><tr><td>refractive index</td><td class=\"f\">n</td><td>(no unit)</td></tr><tr><td>potential difference / voltage</td><td class=\"f\">V</td><td>V, mV, kV</td></tr><tr><td>current</td><td class=\"f\">I</td><td>A, mA</td></tr><tr><td>e.m.f.</td><td class=\"f\">E</td><td>V</td></tr><tr><td>resistance</td><td class=\"f\">R</td><td>Ω</td></tr><tr><td>charge</td><td class=\"f\">Q</td><td>C</td></tr><tr><td>count rate</td><td class=\"f\"></td><td>counts / s, counts / min</td></tr><tr><td>half-life</td><td class=\"f\"></td><td>s, min, h, days, weeks, years</td></tr><tr><td>Hubble constant</td><td class=\"f\">H₀</td><td>s⁻¹</td></tr></table>"}]}],"AP0":[{"num":"1.","title":"Practical skills and tricks","blocks":[{"name":"Using apparatus","bullets":["Balance: set to zero, or tare, before use. Put the object at the centre of the pan.","Measuring cylinder: read at the bottom of the meniscus, with the eye level with the water surface. Not below the meniscus, and not looking down at it.","Ruler: close to the object, parallel to it, eye perpendicular to the scale. Use a set square or pointer to line up the object with the scale.","Record to the precision of the instrument: 91 cm³, not 91.0 cm³, on a cylinder with 1 cm³ divisions. 2.4 V, not 2.40 V, on a meter that reads to 0.1 V."]},{"name":"Planning an experiment","bullets":["Plan the experiment in the question, not one you practised before. In 2026 some candidates described a lid and no-lid comparison when the question was about starting temperature.","Include: apparatus, method, the control variable stated as kept constant, a table with headings and units, and how to reach a conclusion.","Units in table headings use a slash: temperature / °C. Write °C, not C°.","For a conclusion, say how you would compare results or plot a graph with named axes. A prediction is not a conclusion.","Repeat for at least 5 values of the independent variable, and repeat each reading and take a mean."]},{"name":"Graphs","bullets":["Label both axes with quantity and unit. Do not reverse the axes.","Choose a regular scale that fills more than half the grid. Do not use awkward scales such as 3 squares per unit.","Plot neat small crosses, within half a small square. Use a sharp pencil.","Draw one thin best-fit line with a balance of points on each side. Do not force it through the origin.","Directly proportional means a straight line through the origin. A straight line alone is not enough."]},{"name":"Evaluating results","bullets":["Two values are the same within the limits of experimental accuracy if they differ by less than about 10%. Example: 7.5 Ω and 7.7 Ω agree.","An improvement changes the method or apparatus, such as a measuring cylinder with smaller divisions or more glass balls. A good technique, such as reading at eye level, is not an improvement.","Say repeat and calculate a mean, not only repeat.","Digital meters: say more accurate or easier to read, with the word more."]}]},{"num":"2.","title":"Measurements: Paper 6 notes","blocks":[{"name":"Reading a scale","bullets":["Put the eye level with the scale mark, at 90°, to avoid parallax error.","Read to half of the smallest division."],"fig":"<svg viewBox=\"0 0 300 150\" width=\"300\" role=\"img\" aria-label=\"Reading a ruler without parallax error\"><rect class=\"fl\" x=\"40\" y=\"60\" width=\"220\" height=\"26\" rx=\"0\" /><line class=\"l\" x1=\"50\" y1=\"60\" x2=\"50\" y2=\"80\"/><text class=\"c s\" x=\"50\" y=\"98\">0</text><line class=\"l\" x1=\"70\" y1=\"60\" x2=\"70\" y2=\"72\"/><line class=\"l\" x1=\"90\" y1=\"60\" x2=\"90\" y2=\"72\"/><line class=\"l\" x1=\"110\" y1=\"60\" x2=\"110\" y2=\"72\"/><line class=\"l\" x1=\"130\" y1=\"60\" x2=\"130\" y2=\"72\"/><line class=\"l\" x1=\"150\" y1=\"60\" x2=\"150\" y2=\"80\"/><text class=\"c s\" x=\"150\" y=\"98\">5</text><line class=\"l\" x1=\"170\" y1=\"60\" x2=\"170\" y2=\"72\"/><line class=\"l\" x1=\"190\" y1=\"60\" x2=\"190\" y2=\"72\"/><line class=\"l\" x1=\"210\" y1=\"60\" x2=\"210\" y2=\"72\"/><line class=\"l\" x1=\"230\" y1=\"60\" x2=\"230\" y2=\"72\"/><line class=\"l\" x1=\"250\" y1=\"60\" x2=\"250\" y2=\"80\"/><text class=\"c s\" x=\"250\" y=\"98\">10</text><line class=\"a \" x1=\"150\" y1=\"40\" x2=\"150\" y2=\"58\" marker-end=\"url(#ahA)\"/><text class=\"c s\" x=\"150\" y=\"34\">eye level, 90° to the scale</text><text class=\"c s\" x=\"150\" y=\"130\">read the scale from directly above: avoids parallax error</text></svg>"},{"name":"How to display results so the trend is easy to see","bullets":["Plot a graph","of ___ against ___"]},{"name":"Continuing an experiment or testing a suggestion","bullets":["Take additional readings at times beyond the last one, for example at least another 180 s.","Use at least 4 values of ___."]},{"name":"How to take an apparatus reading at a precise time","bullets":["Have the stop-watch and the other apparatus near each other.","Set a timer for every 30 s.","One student watches the timer and another student reads the other apparatus."]},{"name":"Checking whether two variables are directly proportional","bullets":["Calculate a ÷ b for different points, and judge if the values are equal (close enough to be considered equal).","Plot a graph of a against b. It is a straight line that passes through the origin."]},{"name":"Systematic errors","bullets":["The force meter has not been set to zero at the start."]},{"name":"Significant figures","bullets":["2 significant figures is more suitable.","Data values in a table should have fewer significant figures than other answers, or refer to the precision of the apparatus."]},{"name":"Experimental accuracy","bullets":["Use the idea of within or beyond the limits of experimental accuracy.","If the values are equal, it is enough to say that the values are equal."]},{"name":"Checking that values are reproducible","bullets":["Repeat with ___ on the other side of the normal.","Repeat with optical pins."]},{"name":"Accuracy and digital scales","bullets":["Smaller measurements give larger percentage uncertainties.","Digital scales: more accurate, and they avoid parallax error."]},{"name":"Inaccuracies","bullets":["The line of best fit is approximate.","The gradient is approximate, not accurate, and can vary."]},{"name":"Paper 6 points from the 2024 and 2025 mark schemes","bullets":["Find the balance point by checking where the ruler just tips one way, then the other way.","Set the lamp, the object and the lens at the same height. Keep the lens and the screen perpendicular to the bench. Fix the metre rule to the bench.","Move the screen slowly, backwards and forwards, to find the sharpest image.","Make the pin separation as large as possible. A small separation gives a large error in the ray direction.","A mass of clay that is small compared with the mass of the metre ruler does not change the result much. Say this in the answer, with the reason.","Compare values with the limits of experimental accuracy. Give the size of the difference, or the percentage, in your answer."]},{"name":"Always take multiple readings","bullets":["Take multiple readings and average them.",{"t":"Trial readings:","sub":["To ensure that the values of ___ are appropriate."]}]}]}],"AP1":[{"num":"1.","title":"Investigation: planning (Paper 6 notes)","blocks":[{"name":"Mark distribution for a planning question","bullets":["Apparatus or diagram: IIIIII",{"t":"Method:","sub":["Dependent variable (measure): IIIIIIIII","Calculate: II","Repeat: IIIIII"]},"Controlled variables: IIIIII","Repeat and take the average (at least 5 sets of data): IIIII","Independent variable (how it is changed): I","Table: IIIIIII","Plot a graph or bar chart: IIIIII"]},{"name":"AMD CCRR TIP","bullets":[{"t":"(A) Apparatus:","sub":["Mention what apparatus you will use, or complete any diagram given."]},{"t":"(M and D) Method:","sub":["Measure the independent variable using the apparatus you mentioned.","Do the experiment, clearly showing what you will measure (the dependent variable) using the other apparatus you mentioned."]},{"t":"(C) Calculate:","sub":["Calculate the variable you are asked about."]},{"t":"(I and R) Independent variable and repeat:","sub":["Repeat with five different values of the independent variable.","Show how you will change the independent variable."]},{"t":"(C) Controlled variables:","sub":["Mention 3 controlled variables."]},{"t":"(R) Repeat:","sub":["Repeat each measurement and take the average.","Obtain 5 sets of data."]},{"t":"(T) Table:","sub":["Draw a table with as many columns as you can and mention every variable.","Mention controlled variables only if they are part of the equation."]},{"t":"(P) Plot:","sub":["Plot a graph and specify the axes, or compare the results in a table to see whether changing the independent variable has an effect on the dependent variable."]}]}]},{"num":"2.","title":"Planning an experiment","blocks":[{"name":"What a full-mark plan contains","bullets":["§ Apparatus: name the measuring instruments, for example a thermometer and a stop-watch, or a metre ruler and a protractor.","§ Method: set the independent variable, carry out the test, measure the dependent variable.","§ Repeat for different values of the independent variable.","§ Control variable: say which one stays the same.","§ Table: columns for the independent and the dependent variable, both with units.","§ Analysis: compare the readings in the table, or plot a graph with the axes named.","§ One extra point: at least 5 sets of data, repeat each reading and take the mean, or a way to read the value accurately."]},{"name":"Cooling experiment: what a full-mark plan contains","bullets":["Apparatus: a thermometer and a stop-watch.","Method: measure the thickness of the insulation, then the starting and final temperatures and the time. Repeat for each thickness.","Control: the volume of water and the starting temperature.","Table: columns for thickness, temperature and time, with correct units.","Analysis: compare the temperature changes, or plot a line graph of temperature against time for each thickness.","Extra: at least five sets of data, or repeat and average. Calculate the rate of cooling from the temperature change over the time.","Reading: have the stop-watch and thermometer near each other, or set a timer for every 30 s, so the readings are at precise times."]},{"name":"Planning questions","cls":"c3","bullets":[],"extra":true,"apPlan":true,"qs":[{"sess":"m23","at":"1.2 C","pt":"X","src":"m23 · Paper 62 · Q4","q":"A student investigates the motion of a ball through the air. Plan an experiment to investigate how the range of the ball depends on the angle at which it is launched from a flexible channel that can be bent at different angles. The range is the horizontal distance that the ball travels after leaving the end of the channel and before hitting the ground. A selection of balls of different diameter and mass is available. List any additional apparatus, explain briefly how to do the experiment, state the key variables to keep constant, draw a table with column headings, and explain how to use the results to reach a conclusion.","m":7,"ms":[{"h":"MP1 apparatus:","items":["metre ruler","protractor"]},{"h":"MP2 method:","items":["set initial launch angle","roll ball","measure range"]},"MP3 repeat for different angle",{"h":"MP4 control variable (one from):","items":["diameter of ball","mass of ball","angle / height of (upper end of) channel"]},"MP5 table: with columns for independent variable and dependent variable (at least) and both with units",{"h":"MP6 analysis:","items":["compare readings in a table to see if change in independent variable produces change in dependent variable","plot (line) graph (with axes specified)"]},{"h":"MP7 additional point (one from):","items":["at least 5 sets of data taken","repeat each measurement and take average","means of accurate indication of point at which ball hits floor","clear indication of where to measure range from"]}],"ex":["Stronger candidates showed a logical approach, structured as suggested by the bullet points in the question, with concise sentences which communicated ideas well. Candidates often missed straightforward points if planning was not approached in a sequential way.","Many candidates did not read the information correctly and planned an experiment which investigated how the range was affected by changing the mass or diameter of the ball.","Many candidates were able to identify the need for a metre rule / tape measure and a protractor to measure the variables of range and angle. A protractor was the apparatus most often omitted by others.","Some candidates incorrectly suggested measuring the distance to the position that the ball reached when it had stopped rolling, rather than to the point at which it landed after leaving the channel.","Many well-thought-out tables were seen, containing clear columns for readings of independent and dependent variables, with appropriate units. The most common error was the omission of units."]},{"sess":"m24","at":"2.3.3","pt":"C3","src":"m24 · Paper 62 · Q4","m":7,"q":"A student investigates the effect of insulation on the cooling of a liquid. Plan an experiment which will enable her to investigate how changing the thickness of insulation surrounding a beaker affects the rate of cooling of hot water in the beaker. The apparatus available includes: a glass beaker, a supply of hot water, a lid to fit the beaker and strips of insulation which can be cut to size. In your plan: list any additional apparatus needed; explain briefly how to do the experiment, including the measurements to take; state the key variables to keep constant; draw a table with column headings; explain how to use the readings to reach a conclusion.","ms":[{"h":"Mark points (1 mark each):","items":["apparatus: thermometer and stopwatch","method: measure the independent variable (thickness of insulation); measure initial and final temperatures and time","repeat for each new value of the independent variable","control variable, one stated: volume of water or initial temperature","table: correct columns for the independent and dependent variables, with correct units","analysis: compare the readings to see whether the thickness changes the rate of cooling, or plot a line graph with axes specified","additional point: at least 5 sets of data, or repeat and average, or a correct method to calculate the rate of cooling"]}],"ex":["Strong plans named a thermometer and a stop-watch, and took the readings at precise times.","Many candidates did not state a controlled variable. Name one, such as the volume of water."]},{"sess":"m26","at":"2.3.4","pt":"C1","src":"m26 · Paper 62 · Q4 (plan)","q":"A student investigates the rate of cooling of hot water in a container which has a lid. Plan an experiment to investigate the effect of different starting temperatures on the rate of cooling. Apparatus available: a beaker, a measuring cylinder, a supply of hot water, a lid. State additional apparatus, method, key variables to keep constant, a results table, and how to reach a conclusion.","m":7,"ms":["MP1 apparatus: thermometer and stop-watch","MP2 method: measure starting temperature and temperature after given time OR measure starting temperature and time to drop to given temperature / room temp","MP3 repeat for different starting temperatures","MP4 control variable: constant volume of water","MP5 table: columns, with units, for starting temperature and dependent variable, e.g. starting temperature / °C and final temperature / °C OR time (to drop to given temperature) / s",{"h":"MP6 analysis, any one from:","items":["compare readings to see if change in initial temperature produces change in dependent variable / rate of cooling","plot (line) graph (with axes specified)"]},{"h":"MP7 additional point, any one from:","items":["at least 5 starting temperatures used","repeat for each value of independent variable and take average","room temperature constant","description of calculating rate of cooling from results","use lid every time"]}],"ex":["Most candidates stated that a stopwatch and a thermometer were needed, often in a dedicated first statement.","Some candidates measured the temperature every 30 seconds and did not give a final temperature at which they would end the experiment. Some had practised a comparison of beakers with and without lids and described that experiment instead.","Some candidates did not clearly state their control variable, for example 100 ml without saying it should remain constant. Some offered parts of the apparatus as control variables.","Tables did not always match the experiment: a heading of 'temperature' rather than 'initial temperature'. Units were sometimes missing; C° was a common replacement for °C.","Some candidates gave a prediction instead of describing how to draw a conclusion. Some suggested a graph of temperature against time without mentioning multiple lines for different starting temperatures."]},{"sess":"s26","at":"1.2 C","pt":"X","src":"s26 · Paper 62 · Q4","q":"A student investigates the time taken for a metal ball to fall between two lines marked on a measuring cylinder of oil. Plan an experiment to investigate how the time taken depends on one variable.","m":6,"ms":[{"h":"Any from:","items":["variable: mass OR diameter OR size OR weight OR volume OR material of the ball; height of release; temperature of the oil","additional apparatus: stop-watch OR timer","method: release ball, measure time between the two lines; repeat for a new value of the variable","control variables stated explicitly (for example height of release if mass is the variable)","results table with the independent variable and time, with units","conclusion: compare readings to see whether a change in the variable changes t; or plot a labelled graph"]}]}]}]}],"AP3":[{"num":"Paper 6","title":"Density and measuring: Paper 6 notes","blocks":[{"name":"Measuring diameters","bullets":["Measure multiple diameters rather than one, to reduce the effect of uncertainty.","Use a marble between two blocks and measure the gap in at least two places. Check that the gaps are equal, to make sure the blocks are parallel.","It is difficult to measure the diameter directly, because it is hard to find the centre of the ball. Using a ruler to measure the diameter directly gives parallax errors."]},{"name":"Measuring the volume of particles with a measuring cylinder","bullets":["Gaps between the grains: when using water, the gaps fill with water."]},{"name":"Volume of modelling clay and measuring irregular objects","bullets":["It is difficult to measure irregular dimensions.","Repeat in several places (for each dimension) and take averages."]},{"name":"Errors and inaccuracies","bullets":[{"t":"Measuring cylinder:","sub":["The sand surface is not flat.",{"t":"The measuring cylinder only reads to 1 cm³ (graduations too large).","sub":["Use a smaller measuring cylinder or a greater number of marbles."]},"Water sticks to the sides of the measuring cylinder."]},{"t":"Balance:","sub":["A top pan balance only reads to the nearest gram."]},{"t":"Test tube:","sub":["The test tube is not a perfect cylinder: its diameter is not uniform and it is curved at the bottom.","It is difficult to get a ruler close to the test tube.","It is difficult to judge the position of the water level in the test tube.","Water volumes are small, so there is a large uncertainty in the measuring cylinder.","The test tube diameter is small, so there is a large uncertainty in the answer.","Height changes are small, so the result is unreliable."]},{"t":"Measurements:","sub":["The line of best fit is approximate.","The gradient is approximate, not accurate, and can vary."]},{"t":"Measuring volume with a measuring cylinder:","sub":["Droplets stay on the clay.","Wood absorbs water."]}]},{"name":"More accurate values","bullets":["The volume is measured directly, instead of using dimensions.","Use the precision of the measuring cylinder (its graduations)."]},{"name":"Precautions when reading a measuring cylinder","bullets":["Read the bottom of the meniscus, because there is a very small volume of water between the bottom and the top of the meniscus.","Make sure the measuring cylinder is on a horizontal surface.","Read the scale of the measuring cylinder perpendicularly."]}]},{"num":"1.1 A","title":"Measuring length, volume and time","blocks":[{"id":"C1","lv":"C","name":"Describe the use of rulers and measuring cylinders to find a length or a volume","bullets":["Ruler: put the zero mark, not the worn end, at one end of the object. Read the scale with the eye perpendicular to the scale to stop parallax error.","A metre rule reads to 1 mm. Give the reading to the nearest mm, for example 24.6 cm or 246 mm.",{"t":"Measuring cylinder, precautions:","sub":["Read the bottom of the meniscus. There is a very small volume of water between the bottom and the top of the meniscus.","Make sure the measuring cylinder is on a horizontal surface.","Read the scale of the measuring cylinder perpendicularly."]},"§ Measure from the bottom of the meniscus, with the eye level with the water surface.","1 cm³ = 1 ml. 1000 cm³ = 1 dm³ = 1 litre. 1 m³ = 1 000 000 cm³.","Read the bottom of the meniscus. Reading the top of the meniscus gives a volume that is too large.","§ Top-pan balance, for an accurate reading: zero or tare the balance before the measurement, place the measuring cylinder on the centre of the balance, and subtract the mass reading taken before the cylinder was placed on the balance."],"fig":"<svg viewBox=\"0 0 340 185\" width=\"340\" role=\"img\" aria-label=\"Ruler and measuring cylinder readings\"><rect class=\"fl\" x=\"20\" y=\"100\" width=\"200\" height=\"22\" rx=\"0\" /><line class=\"l\" x1=\"20\" y1=\"100\" x2=\"20\" y2=\"112\"/><line class=\"l\" x1=\"30\" y1=\"100\" x2=\"30\" y2=\"107\"/><line class=\"l\" x1=\"40\" y1=\"100\" x2=\"40\" y2=\"112\"/><line class=\"l\" x1=\"50\" y1=\"100\" x2=\"50\" y2=\"107\"/><line class=\"l\" x1=\"60\" y1=\"100\" x2=\"60\" y2=\"112\"/><line class=\"l\" x1=\"70\" y1=\"100\" x2=\"70\" y2=\"107\"/><line class=\"l\" x1=\"80\" y1=\"100\" x2=\"80\" y2=\"112\"/><line class=\"l\" x1=\"90\" y1=\"100\" x2=\"90\" y2=\"107\"/><line class=\"l\" x1=\"100\" y1=\"100\" x2=\"100\" y2=\"112\"/><line class=\"l\" x1=\"110\" y1=\"100\" x2=\"110\" y2=\"107\"/><line class=\"l\" x1=\"120\" y1=\"100\" x2=\"120\" y2=\"112\"/><line class=\"l\" x1=\"130\" y1=\"100\" x2=\"130\" y2=\"107\"/><line class=\"l\" x1=\"140\" y1=\"100\" x2=\"140\" y2=\"112\"/><line class=\"l\" x1=\"150\" y1=\"100\" x2=\"150\" y2=\"107\"/><line class=\"l\" x1=\"160\" y1=\"100\" x2=\"160\" y2=\"112\"/><line class=\"l\" x1=\"170\" y1=\"100\" x2=\"170\" y2=\"107\"/><line class=\"l\" x1=\"180\" y1=\"100\" x2=\"180\" y2=\"112\"/><line class=\"l\" x1=\"190\" y1=\"100\" x2=\"190\" y2=\"107\"/><line class=\"l\" x1=\"200\" y1=\"100\" x2=\"200\" y2=\"112\"/><line class=\"l\" x1=\"210\" y1=\"100\" x2=\"210\" y2=\"107\"/><line class=\"l\" x1=\"220\" y1=\"100\" x2=\"220\" y2=\"112\"/><text class=\"c s\" x=\"20\" y=\"138\">0</text><text class=\"c s\" x=\"60\" y=\"138\">2</text><text class=\"c s\" x=\"100\" y=\"138\">4</text><text class=\"c s\" x=\"140\" y=\"138\">6</text><text class=\"c s\" x=\"180\" y=\"138\">8</text><text class=\"c s\" x=\"220\" y=\"138\">10</text><text class=\"s\" x=\"232\" y=\"138\">cm</text><rect class=\"fa\" x=\"20\" y=\"64\" width=\"100\" height=\"24\" rx=\"0\" /><text class=\"c\" x=\"70\" y=\"80\">object</text><line class=\"t \" x1=\"20\" y1=\"52\" x2=\"120\" y2=\"52\" marker-end=\"url(#ahT)\"/><line class=\"t \" x1=\"120\" y1=\"52\" x2=\"20\" y2=\"52\" marker-end=\"url(#ahT)\"/><text class=\"c cap\" x=\"70\" y=\"44\">5.0 cm</text><text class=\"c s\" x=\"120\" y=\"162\">eye perpendicular to the scale</text><rect class=\"l\" x=\"262\" y=\"14\" width=\"44\" height=\"140\" rx=\"4\" /><path class=\"fl\" d=\"M263 72Q284 96 305 72V152H263Z\" /><path class=\"a th\" d=\"M263 72Q284 96 305 72\" /><line class=\"l\" x1=\"262\" y1=\"28\" x2=\"271\" y2=\"28\"/><line class=\"l\" x1=\"262\" y1=\"42\" x2=\"271\" y2=\"42\"/><line class=\"l\" x1=\"262\" y1=\"56\" x2=\"271\" y2=\"56\"/><line class=\"l\" x1=\"262\" y1=\"70\" x2=\"271\" y2=\"70\"/><line class=\"l\" x1=\"262\" y1=\"84\" x2=\"271\" y2=\"84\"/><line class=\"l\" x1=\"262\" y1=\"98\" x2=\"271\" y2=\"98\"/><line class=\"l\" x1=\"262\" y1=\"112\" x2=\"271\" y2=\"112\"/><line class=\"l\" x1=\"262\" y1=\"126\" x2=\"271\" y2=\"126\"/><line class=\"l\" x1=\"262\" y1=\"140\" x2=\"271\" y2=\"140\"/><line class=\"q d\" x1=\"238\" y1=\"84\" x2=\"306\" y2=\"84\"/><text class=\"r s\" x=\"236\" y=\"44\">eye level with the</text><text class=\"r s\" x=\"236\" y=\"56\">bottom of the curve</text><line class=\"a \" x1=\"240\" y1=\"60\" x2=\"276\" y2=\"82\" marker-end=\"url(#ahA)\"/><text class=\"c s\" x=\"284\" y=\"172\">cm<tspan dy=\"-4\" font-size=\"75%\">3</tspan><tspan dy=\"4\">​</tspan></text></svg>","qs":[{"sess":"m26","at":"1.1 A","pt":"C1","src":"m26 · Paper 62 · Q1(a)","parts":[["Describe one technique for using a top-pan balance to measure the mass of the measuring cylinder and water to ensure an accurate reading.",1],["Describe two techniques that the student uses when measuring the volume of the water to ensure an accurate reading.",2]],"m":3,"ms":[{"h":"(a) any one from:","items":["zero / tare balance before measurement","subtract mass reading from before cylinder placed on balance","place cylinder on centre of balance"]},{"h":"(b)","items":["(measure) from bottom of meniscus","(measure) with eye level with water surface / meniscus OR perpendicular viewing (of scale) / view (scale) at a right angle"]}],"ex":["Reference was made to ensuring the reading was zero before the measurement was taken or that the measuring cylinder must be placed in the centre of the balance.","Some candidates referred to a measurement made from below the meniscus. This answer is incorrect because there are many places to take a measurement below the meniscus, none of which are correct.","Some candidates referred to eye level perpendicular with the water surface. This implies they are looking down on the surface from above.","Some candidates referred to the measuring cylinder needing to be at eye level. This answer does not provide a clear indication where the eye level should be in relation to the water level."]}]},{"id":"C2","lv":"C","name":"Describe how to measure a variety of time intervals using clocks and digital timers","bullets":["Long intervals, for example minutes to hours: use a clock or a watch.","Short intervals, for example a few seconds: use a stopwatch or a digital timer. A hand-operated stopwatch reads to 0.01 s, but human reaction time is about 0.1 s to 0.3 s.","Very short intervals, for example a falling ball: use light gates connected to a digital timer. This removes reaction time.","Read the whole display. For example 1 min 14.83 s = 74.83 s."],"fig":"<svg viewBox=\"0 0 380 175\" width=\"380\" role=\"img\" aria-label=\"Pendulum swinging between A and B, with vertical marker\"><rect class=\"fx\" x=\"70\" y=\"6\" width=\"160\" height=\"6\" rx=\"0\" /><circle class=\"fl\" cx=\"110\" cy=\"110\" r=\"9\" style=\"opacity:.8\"/><line class=\"l d\" x1=\"150\" y1=\"12\" x2=\"110\" y2=\"110\"/><text class=\"c b\" x=\"98\" y=\"132\">A</text><circle class=\"fl\" cx=\"190\" cy=\"110\" r=\"9\" style=\"opacity:.8\"/><line class=\"l d\" x1=\"150\" y1=\"12\" x2=\"190\" y2=\"110\"/><text class=\"c b\" x=\"202\" y=\"132\">B</text><path class=\"q d\" d=\"M112 124Q150 142 188 124\" marker-end=\"url(#ahQ)\"/><g class=\"f-pen\" style=\"transform-origin:150px 12px\"><line class=\"l\" x1=\"150\" y1=\"12\" x2=\"150\" y2=\"112\"/><circle class=\"fa\" cx=\"150\" cy=\"118\" r=\"10\" /></g><line class=\"q d\" x1=\"150\" y1=\"12\" x2=\"150\" y2=\"150\"/><text class=\"s\" x=\"158\" y=\"160\">vertical marker</text><text class=\"s\" x=\"240\" y=\"60\">one oscillation:</text><text class=\"s\" x=\"240\" y=\"74\">A to B and back to A</text><text class=\"s ac\" x=\"240\" y=\"100\">T = time for n swings</text><text class=\"s ac\" x=\"240\" y=\"113\">÷ n</text></svg><svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Choosing a timer\"><text class=\"s ac\" x=\"8\" y=\"13\">Measuring time intervals: choose the timer</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><circle class=\"l\" cx=\"94.66666666666667\" cy=\"44\" r=\"34\" /><line class=\"l th\" x1=\"94.66666666666667\" y1=\"44\" x2=\"94.66666666666667\" y2=\"22\"/><line class=\"a th\" x1=\"94.66666666666667\" y1=\"44\" x2=\"108.66666666666667\" y2=\"52\"/><circle class=\"fx\" cx=\"94.66666666666667\" cy=\"44\" r=\"2.5\" /></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Long: minutes to hours</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">use a clock or watch</text></g><g transform=\"translate(205.33333333333334,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><circle class=\"l\" cx=\"94.66666666666667\" cy=\"50\" r=\"30\" /><rect class=\"fl\" x=\"89.66666666666667\" y=\"12\" width=\"10\" height=\"8\" rx=\"0\" /><line class=\"a th\" x1=\"94.66666666666667\" y1=\"50\" x2=\"106.66666666666667\" y2=\"36\"/><circle class=\"fx\" cx=\"94.66666666666667\" cy=\"50\" r=\"2.5\" /></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Few seconds: stopwatch</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">reaction time 0.1 to 0.3 s</text></g><g transform=\"translate(402.6666666666667,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><circle class=\"fa\" cx=\"94.66666666666667\" cy=\"6\" r=\"6\" /><line class=\"a \" x1=\"94.66666666666667\" y1=\"16\" x2=\"94.66666666666667\" y2=\"74\" marker-end=\"url(#ahA)\"/><rect class=\"ft\" x=\"68.66666666666667\" y=\"28\" width=\"52\" height=\"4\" rx=\"0\" /><rect class=\"ft\" x=\"68.66666666666667\" y=\"58\" width=\"52\" height=\"4\" rx=\"0\" /><rect class=\"fl\" x=\"138.66666666666669\" y=\"34\" width=\"40\" height=\"22\" rx=\"3\" /><text class=\"c s\" x=\"158.66666666666669\" y=\"49\">0.31 s</text><line class=\"t\" x1=\"120.66666666666667\" y1=\"30\" x2=\"138.66666666666669\" y2=\"40\"/><line class=\"t\" x1=\"120.66666666666667\" y1=\"60\" x2=\"138.66666666666669\" y2=\"50\"/></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Very short: light gates</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">and digital timer: no</text><text class=\"c s\" x=\"94.66666666666667\" y=\"148\">reaction time error</text></g></svg>"},{"id":"C3","lv":"C","name":"Determine an average value for a small distance and for a short interval of time by measuring multiples (including the period of oscillation of a pendulum)","bullets":["Measure many at once, then divide. For example measure the thickness of 100 sheets of paper, then divide by 100.",{"t":"Period of a pendulum:","ol":true,"sub":["Pull the bob a small distance to the side and release it.","Use a fiducial point, such as a pin or vertical marker, and start counting from zero when the pendulum passes the vertical.","Start the stopwatch as the bob passes the marker. Count at least 10 complete oscillations.","One complete oscillation is from one side, to the other side, and back to the start position.","Period T = total time ÷ number of oscillations. Repeat and take an average."]},"Timing x oscillations instead of one reduces the effect of reaction timing errors: the error is spread over x oscillations, so the percentage error is smaller.","Two measured values are the same if they differ by 10% or less of either value. If they differ by more than 10%, they are different.","Pendulum method: time 20 oscillations and divide by 20 to find the period T. Using 20 oscillations reduces the error caused by reaction time. Measure the bob diameter with two blocks and a ruler, halve it, and add the radius to the string length.","Plot T² against the length. If the points give a straight line through the origin, T² is directly proportional to the length.","§ Timing a pendulum: start the stopwatch when the bob is released, or when it passes a certain point on its swing, and stop the timer when the bob returns to its original position. Place a pin or vertical marker at the lowest point of the swing, where the bob moves fastest, to count the oscillations and give more accurate timing. Time at least 10 swings, divide the time for n complete oscillations by n, and describe one complete oscillation. Repeat and take an average of the results."],"fig":"<svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Pendulum steps\"><text class=\"s ac\" x=\"8\" y=\"13\">Period of a pendulum</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><line class=\"l th\" x1=\"40\" y1=\"4\" x2=\"100\" y2=\"4\"/><line class=\"l\" x1=\"70\" y1=\"4\" x2=\"70\" y2=\"50\"/><circle class=\"fa\" cx=\"70\" cy=\"57\" r=\"7\" /><line class=\"q th\" x1=\"70\" y1=\"66\" x2=\"70\" y2=\"88\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">Hang the bob. Put a marker</text><text class=\"c sm\" x=\"70\" y=\"136\">(fiducial pin) at the centre</text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><line class=\"l th\" x1=\"40\" y1=\"4\" x2=\"100\" y2=\"4\"/><line class=\"l\" x1=\"70\" y1=\"4\" x2=\"50\" y2=\"50\"/><circle class=\"fa\" cx=\"50\" cy=\"57\" r=\"7\" /><line class=\"l d\" x1=\"70\" y1=\"4\" x2=\"70\" y2=\"52\"/><line class=\"q th\" x1=\"70\" y1=\"66\" x2=\"70\" y2=\"88\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">Pull the bob a small</text><text class=\"c sm\" x=\"70\" y=\"136\">distance to the side</text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><line class=\"l th\" x1=\"40\" y1=\"4\" x2=\"100\" y2=\"4\"/><line class=\"l\" x1=\"70\" y1=\"4\" x2=\"70\" y2=\"50\"/><circle class=\"fa\" cx=\"70\" cy=\"57\" r=\"7\" /><line class=\"t \" x1=\"82\" y1=\"44\" x2=\"94\" y2=\"44\" marker-end=\"url(#ahT)\"/><circle class=\"l\" cx=\"116\" cy=\"30\" r=\"13\" /><line class=\"a th\" x1=\"116\" y1=\"30\" x2=\"122\" y2=\"22\"/><circle class=\"fx\" cx=\"116\" cy=\"30\" r=\"2\" /></g><text class=\"c sm\" x=\"70\" y=\"124\">Release. Start the watch</text><text class=\"c sm\" x=\"70\" y=\"136\">as the bob passes the marker</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><line class=\"l th\" x1=\"40\" y1=\"4\" x2=\"100\" y2=\"4\"/><line class=\"l d\" x1=\"70\" y1=\"4\" x2=\"50\" y2=\"50\"/><line class=\"l d\" x1=\"70\" y1=\"4\" x2=\"90\" y2=\"50\"/><circle class=\"fa\" cx=\"50\" cy=\"57\" r=\"6\" style=\"opacity:.5\"/><circle class=\"fa\" cx=\"90\" cy=\"57\" r=\"6\" style=\"opacity:.5\"/><path class=\"t\" d=\"M52 74Q70 82 88 74\" marker-end=\"url(#ahT)\"/><text class=\"c b\" x=\"70\" y=\"44\">x10</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Count 10 swings, T = t ÷ 10</text><text class=\"c sm\" x=\"70\" y=\"136\">Repeat and take the mean</text></g></svg>"}]},{"num":"1.3","title":"Mass and weight","blocks":[{"id":"C4","lv":"C","name":"Know that weights (and masses) may be compared using a balance","bullets":["A beam balance compares two weights. If the weights balance, the masses are also equal, because both are in the same gravitational field.","A top-pan balance measures the force on the pan and shows it as a mass. Set it to zero, or tare it, before use. Put the object at the centre of the pan."],"fig":"<svg viewBox=\"0 0 300 150\" width=\"300\" role=\"img\" aria-label=\"Balance comparing two masses\"><path class=\"fl\" d=\"M150 40L130 120H170Z\" /><line class=\"l th\" x1=\"60\" y1=\"40\" x2=\"240\" y2=\"40\"/><line class=\"l\" x1=\"60\" y1=\"40\" x2=\"60\" y2=\"60\"/><line class=\"l\" x1=\"240\" y1=\"40\" x2=\"240\" y2=\"60\"/><path class=\"fl\" d=\"M40 60H80L72 78H48Z\" /><path class=\"fl\" d=\"M220 60H260L252 78H228Z\" /><rect class=\"fa\" x=\"50\" y=\"60\" width=\"20\" height=\"10\" rx=\"0\" /><rect class=\"ft\" x=\"230\" y=\"60\" width=\"20\" height=\"10\" rx=\"0\" /><line class=\"a \" x1=\"60\" y1=\"98\" x2=\"60\" y2=\"128\" marker-end=\"url(#ahA)\"/><line class=\"a \" x1=\"240\" y1=\"98\" x2=\"240\" y2=\"128\" marker-end=\"url(#ahA)\"/><text class=\"c\" x=\"60\" y=\"142\">W<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text><text class=\"c\" x=\"240\" y=\"142\">W<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text><text class=\"c cap\" x=\"150\" y=\"20\">balanced: m<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan> = m<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text></svg>"}]},{"num":"1.4","title":"Density","blocks":[{"id":"C2","lv":"C","name":"Describe how to determine the density of a liquid, of a regularly shaped solid and of an irregularly shaped solid which sinks in a liquid (volume by displacement), including appropriate calculations","bullets":[{"t":"Liquid:","ol":true,"sub":["Measure the mass of an empty measuring cylinder.","Add the liquid. Read the volume at the bottom of the meniscus.","Measure the mass again. Mass of liquid = difference.","ρ = m ÷ V."]},{"t":"Regular solid:","sub":["Measure the mass on a balance.","Measure the lengths with a ruler or calipers. Calculate the volume, for example V = l × w × h."]},{"t":"Irregular solid that sinks, displacement:","ol":true,"sub":["Read the water volume V₁ in a measuring cylinder.","Lower the object in on a thread, so no water splashes out.","Read the new volume V₂. Volume of the object = V₂ − V₁."]},"To find the value for one small object, use several.",{"t":"§ Improvements:","sub":["Use a smaller measuring cylinder, with smaller scale divisions, or a greater number of marbles so the volume change is larger.","Measure the diameter and calculate the volume.","Repeat and calculate a mean."]},"Fill a displacement can until it overflows, put the pebble in, and collect the overflow water in a measuring cylinder. The volume of water collected is the volume of the pebble."],"fig":"<svg viewBox=\"0 0 340 190\" width=\"340\" role=\"img\" aria-label=\"Density measurement by displacement\"><rect class=\"l\" x=\"20\" y=\"40\" width=\"40\" height=\"110\" rx=\"3\" /><path class=\"fl\" d=\"M21 100Q40 112 59 100V148H21Z\" /><path class=\"a\" d=\"M21 100Q40 112 59 100\" /><text class=\"c\" x=\"40\" y=\"28\">V<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text><text class=\"c s\" x=\"40\" y=\"168\">water</text><rect class=\"l\" x=\"110\" y=\"40\" width=\"40\" height=\"110\" rx=\"3\" /><path class=\"fl\" d=\"M111 82Q130 94 149 82V148H111Z\" /><path class=\"a\" d=\"M111 82Q130 94 149 82\" /><circle class=\"fa\" cx=\"130\" cy=\"130\" r=\"12\" /><text class=\"c\" x=\"130\" y=\"28\">V<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text><text class=\"c s\" x=\"130\" y=\"168\">object in</text><line class=\"q \" x1=\"70\" y1=\"125\" x2=\"102\" y2=\"125\" marker-end=\"url(#ahQ)\"/><text class=\"s\" x=\"210\" y=\"70\">volume of object</text><text class=\"b ac\" x=\"210\" y=\"86\">V = V<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan> − V<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text><rect class=\"fx\" x=\"200\" y=\"128\" width=\"70\" height=\"10\" rx=\"0\" /><rect class=\"fa\" x=\"220\" y=\"112\" width=\"30\" height=\"16\" rx=\"3\" /><text class=\"c s\" x=\"235\" y=\"156\">mass on balance</text><text class=\"b ac\" x=\"235\" y=\"180\">ρ = m ÷ V</text></svg><svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Density experiment\"><text class=\"s ac\" x=\"8\" y=\"13\">Density of a liquid and of an irregular solid</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><path class=\"l\" d=\"M56 12V70H84V12\" /><rect class=\"fl\" x=\"30\" y=\"70\" width=\"80\" height=\"18\" rx=\"3\" /><rect class=\"fa\" x=\"72\" y=\"73\" width=\"34\" height=\"12\" rx=\"2\" /><text class=\"c s\" x=\"89\" y=\"82\">m<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text></g><text class=\"c sm\" x=\"70\" y=\"124\">Mass of the empty</text><text class=\"c sm\" x=\"70\" y=\"136\">cylinder: reading m<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"58\" y=\"38.099999999999994\" width=\"24\" height=\"29.900000000000002\" rx=\"0\" /><path class=\"l\" d=\"M56 12V70H84V12\" /><rect class=\"fl\" x=\"30\" y=\"70\" width=\"80\" height=\"18\" rx=\"3\" /><rect class=\"fa\" x=\"72\" y=\"73\" width=\"34\" height=\"12\" rx=\"2\" /><text class=\"c s\" x=\"89\" y=\"82\">m<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text><line class=\"t \" x1=\"40\" y1=\"2\" x2=\"58\" y2=\"16\" marker-end=\"url(#ahT)\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">Add liquid, read m<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan>.</text><text class=\"c sm\" x=\"70\" y=\"136\">Liquid mass m = m<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan> − m<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"58\" y=\"38\" width=\"24\" height=\"40\" rx=\"0\" /><path class=\"l\" d=\"M56 10V80H84V10\" /><path class=\"l\" d=\"M112 56q10-9 20 0q-10 9-20 0\" /><circle class=\"fx\" cx=\"122\" cy=\"56\" r=\"2.5\" /><line class=\"q \" x1=\"110\" y1=\"56\" x2=\"86\" y2=\"56\" marker-end=\"url(#ahQ)\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">Read V at the bottom</text><text class=\"c sm\" x=\"70\" y=\"136\">of the meniscus. ρ = m ÷ V</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"58\" y=\"28.2\" width=\"24\" height=\"49.8\" rx=\"0\" /><path class=\"l\" d=\"M56 10V80H84V10\" /><line class=\"l\" x1=\"70\" y1=\"0\" x2=\"70\" y2=\"56\"/><circle class=\"fa\" cx=\"70\" cy=\"60\" r=\"6\" /><line class=\"l\" x1=\"48\" y1=\"38\" x2=\"56\" y2=\"38\"/><text class=\"r s\" x=\"44\" y=\"41\">V<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text><line class=\"l\" x1=\"84\" y1=\"28\" x2=\"92\" y2=\"28\"/><text class=\"s\" x=\"96\" y=\"31\">V<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text></g><text class=\"c sm\" x=\"70\" y=\"124\">Solid: read V<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan>, lower it</text><text class=\"c sm\" x=\"70\" y=\"136\">on a thread, read V<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text></g></svg>","qs":[{"sess":"m26","at":"1.4","pt":"C2","src":"m26 · Paper 62 · Q1(b)(c)","q":"A measuring cylinder holds water. The student places four glass balls into the water. The mass increases by 7.2 g and the volume increases by 3.0 cm³.","parts":[["Calculate the mass m of one glass ball.",1],["Calculate the volume V of one glass ball.",1],["Calculate the density of a glass ball and give the unit.",2],["Suggest two improvements that will help a student to determine a more accurate value for the volume of a glass ball.",2]],"m":6,"ms":[{"h":"(a)","items":["1.8 (g)"]},{"h":"(b)","items":["0.75 (cm³)"]},{"h":"(c)","items":["2.4","g / cm³"]},{"h":"(d) any two from:","items":["measuring cylinder with smaller scale divisions / better resolution","measure diameter / radius of ball and calculate volume","use more glass balls (so there is a greater change in volume)","repeat and calculate mean"]}],"ex":["The most common error was just dividing m₂ by 4, or V₂ by 4.","Many candidates were able to correctly calculate, without rounding error, a value of density and give a correct and consistent unit.","Many candidates gave improvements such as using a measuring cylinder with smaller scale divisions, repeating and calculating a mean, using more glass balls or measuring the diameter and calculating the volume.","Some candidates referred to measuring just one ball at a time. Some referred to procedures used to do the experiment well rather than improvements. Some referred to repeating the measurement without calculating the mean."]}]}]}],"AP4":[{"num":"Paper 6","title":"Moments: Paper 6 notes","blocks":[{"name":"Main difficulties in a moments experiment","bullets":["Obtaining an exact balance point.","Judging the position of the centre of the load.","Masses slide on the ruler, or the ruler slides."]},{"name":"Finding the ruler's balance point (the position of its centre of mass)","bullets":[{"t":"Balance the ruler on a pivot with no loads.","sub":["The pivot point is read as the balance point when the ruler is as near to balance as possible. It shows the centre of mass."]},{"t":"OR","sub":["Balance the rule on a pivot. The balance point is at the centre of mass."]}]},{"name":"Make sure the ruler is as close as possible to being balanced","bullets":[{"t":"Allow it to (just) tip one way and then the other way.","sub":[]},{"t":"OR","sub":["Repeat and average.","Move the load back and forth, slowly, to establish the range within which the balance point lies, or until the best balance."]}]},{"name":"Is adding clay to keep the centre of mass at 50 cm a good improvement?","bullets":[{"t":"Yes:","sub":["The mass of clay is only a small percentage of the mass of the metre ruler."]},{"t":"OR No:","sub":["The mass of clay increases or changes the mass of the metre ruler."]}]},{"name":"Hanging a load at a mark","bullets":["Hang the load from a cotton loop on the metre rule, because the cotton loop can be placed precisely on the metre rule."]}]},{"num":"Paper 6","title":"Pendulum: Paper 6 notes","blocks":[{"name":"Measuring the length d of the pendulum","bullets":["Draw a diagram that shows the correct use of a horizontal aid.","Put the metre rule close to the bob and the pendulum.","View perpendicularly.","Measure to the top and to the bottom of the bob and find the average."]},{"name":"Measuring the size of an oscillation","bullets":["Use a ruler or a protractor."]},{"name":"Timing x oscillations instead of one","bullets":["It reduces the effect of (reaction) timing errors, the percentage error and the uncertainty.","The reaction-time error is spread over x oscillations."]},{"name":"Improve accuracy when measuring oscillations","bullets":["Use a fiducial point.","Count from when the pendulum passes the vertical.","Start counting from zero."]},{"name":"Make sure the ruler is horizontal","bullets":["Measure the distance (height) to the bench in 2 places.","Make sure that both ends are equal, so the ruler is horizontal."]}]},{"num":"Paper 6","title":"Springs: Paper 6 notes","blocks":[{"name":"Measuring the length of a spring","bullets":["Keep the ruler close to the spring.","Use a set square (or pointer) to check that the ruler is vertical, and measure the length of the spring.","Draw a diagram that includes the ruler, to show a correct method.","View the reading perpendicularly.","Use a horizontal marker.","Wait for the spring to stop bouncing or oscillating."]},{"name":"Improve the accuracy of results","bullets":["Increase the number of oscillations."]}]},{"num":"1.5.1 A","title":"Effects of forces: change of shape and springs","blocks":[{"id":"C2","lv":"C","name":"Sketch, plot and interpret load–extension graphs for an elastic solid and describe the associated experimental procedures","bullets":[{"t":"Procedure:","ol":true,"sub":["Clamp the spring and a vertical metre rule close to it. Measure the original length l₀, not including the loops.","Add a load, for example 1.0 N. Measure the new length l.","Extension x = l − l₀. Repeat for 2.0 N, 4.0 N, 6.0 N, 8.0 N.","Plot load on the y-axis against extension on the x-axis. Start the axes at the origin."]},{"t":"§ Accurate reading techniques:","sub":["Keep the ruler close to the spring.","Use a set square or pointer to check that the ruler is vertical.","View the reading perpendicularly.","Use a horizontal marker.","Wait for the spring to stop bouncing."]},"§ Load and extension are directly proportional only if the best-fit line is straight and passes through the origin. A straight line alone is not enough.","Read the graph for the total load.","Plot the first point at zero load and zero extension. Choose scales of 2, 4, 5 or 10 units per square, not 3 or 7. Plot the points over at least half of the grid.","Show on the graph how you found the gradient."],"fig":"<svg viewBox=\"0 0 480 195\" width=\"480\" role=\"img\" aria-label=\"Spring and load-extension graph\"><rect class=\"fx\" x=\"30\" y=\"8\" width=\"80\" height=\"6\" rx=\"0\" /><path class=\"l\" d=\"M70 14V30L82 32.15L58 36.45L82 40.75L58 45.05L82 49.349999999999994L58 53.65L82 57.95L58 62.25L82 66.55L58 70.85L82 75.15L58 79.44999999999999L82 83.75L58 88.05L82 92.35L58 96.64999999999999L82 100.95L58 105.25L82 109.55L58 113.85L70 116V124\" /><rect class=\"fa\" x=\"50\" y=\"124\" width=\"40\" height=\"26\" rx=\"3\" /><text class=\"c s\" x=\"70\" y=\"142\">load</text><line class=\"t \" x1=\"125\" y1=\"44\" x2=\"125\" y2=\"124\" marker-end=\"url(#ahT)\"/><text class=\"s\" x=\"133\" y=\"88\">extension</text><line class=\"l \" x1=\"230\" y1=\"160\" x2=\"460\" y2=\"160\" marker-end=\"url(#ah)\"/><line class=\"l \" x1=\"230\" y1=\"160\" x2=\"230\" y2=\"20\" marker-end=\"url(#ah)\"/><text class=\"r s\" x=\"460\" y=\"176\">extension</text><text class=\"s\" x=\"226\" y=\"14\">load / N</text><path class=\"a th\" d=\"M230 160L350 70\" /><path class=\"a d\" d=\"M350 70Q372 52 410 42\" /><circle class=\"fx\" cx=\"350\" cy=\"70\" r=\"4\" /><line class=\"q d\" x1=\"350\" y1=\"74\" x2=\"350\" y2=\"160\"/><text class=\"s\" x=\"356\" y=\"128\">limit of</text><text class=\"s\" x=\"356\" y=\"140\">proportionality</text><text class=\"s\" x=\"240\" y=\"28\">straight line:</text><text class=\"s\" x=\"240\" y=\"40\">F is proportional to x</text></svg><svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Load-extension steps\"><text class=\"s ac\" x=\"8\" y=\"13\">Load and extension of a spring</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><line class=\"l th\" x1=\"44\" y1=\"2\" x2=\"80\" y2=\"2\"/><path class=\"l\" d=\"M64 2L70 3.5L58 6.5L70 9.5L58 12.5L70 15.5L58 18.5L70 21.5L58 24.5L70 27.5L58 30.5L70 33.5L58 36.5L70 39.5L58 42.5L70 45.5L58 48.5L64 50\" /><rect class=\"fl\" x=\"92\" y=\"2\" width=\"10\" height=\"80\" rx=\"0\" /><line class=\"a d\" x1=\"64\" y1=\"50\" x2=\"92\" y2=\"50\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">Clamp the spring next to</text><text class=\"c sm\" x=\"70\" y=\"136\">a vertical rule. Read l<tspan dy=\"3\" font-size=\"75%\">0</tspan><tspan dy=\"-3\">​</tspan></text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><line class=\"l th\" x1=\"44\" y1=\"2\" x2=\"80\" y2=\"2\"/><path class=\"l\" d=\"M64 2L70 3.6L58 6.8L70 10L58 13.2L70 16.4L58 19.6L70 22.8L58 26L70 29.2L58 32.4L70 35.6L58 38.8L70 42L58 45.2L70 48.4L58 51.6L70 54.8L58 58L70 61.2L58 64.4L64 66\" /><rect class=\"fl\" x=\"56\" y=\"66\" width=\"16\" height=\"14\" rx=\"0\" /><rect class=\"fl\" x=\"92\" y=\"2\" width=\"10\" height=\"80\" rx=\"0\" /><line class=\"a d\" x1=\"64\" y1=\"66\" x2=\"92\" y2=\"66\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">Add a load, for example</text><text class=\"c sm\" x=\"70\" y=\"136\">1.0 N. Read the new length l</text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><line class=\"l th\" x1=\"44\" y1=\"2\" x2=\"80\" y2=\"2\"/><path class=\"l\" d=\"M64 2L70 3.6L58 6.8L70 9.9L58 13.1L70 16.3L58 19.4L70 22.6L58 25.8L70 28.9L58 32.1L70 35.3L58 38.4L70 41.6L58 44.8L70 47.9L58 51.1L70 54.3L58 57.4L70 60.6L58 63.8L70 66.9L58 70.1L70 73.3L58 76.4L64 78\" /><rect class=\"fl\" x=\"56\" y=\"78\" width=\"16\" height=\"10\" rx=\"0\" /><line class=\"q d\" x1=\"40\" y1=\"50\" x2=\"104\" y2=\"50\"/><line class=\"q d\" x1=\"40\" y1=\"78\" x2=\"104\" y2=\"78\"/><line class=\"t \" x1=\"96\" y1=\"50\" x2=\"96\" y2=\"78\" marker-end=\"url(#ahT)\"/><line class=\"t \" x1=\"96\" y1=\"78\" x2=\"96\" y2=\"50\" marker-end=\"url(#ahT)\"/><text class=\"s\" x=\"102\" y=\"68\">x</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Extension x = l − l<tspan dy=\"3\" font-size=\"75%\">0</tspan><tspan dy=\"-3\">​</tspan></text><text class=\"c sm\" x=\"70\" y=\"136\">Repeat: 2, 4, 6, 8 N</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><line class=\"l \" x1=\"36\" y1=\"80\" x2=\"110\" y2=\"80\" marker-end=\"url(#ah)\"/><line class=\"l \" x1=\"36\" y1=\"80\" x2=\"36\" y2=\"6\" marker-end=\"url(#ah)\"/><path class=\"a th\" d=\"M36 80L84 30\" /><path class=\"a th\" d=\"M84 30Q96 18 108 16\" /><text class=\"r s\" x=\"110\" y=\"72\">x</text><text class=\"s\" x=\"40\" y=\"12\">F</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Plot load (y) against</text><text class=\"c sm\" x=\"70\" y=\"136\">extension (x)</text></g></svg>"}]},{"num":"1.5.2","title":"Turning effect of forces","blocks":[{"id":"S6","lv":"S","name":"Describe an experiment to demonstrate that there is no resultant moment on an object in equilibrium","bullets":[{"t":"Method:","ol":true,"sub":["Balance a metre rule on a pivot at its centre of gravity, the 50 cm mark.","Hang known weights at different distances on both sides. Move them until the rule balances.","Measure each distance from the pivot.","Calculate the clockwise and anticlockwise moments. They are equal within experimental error.","Repeat with different weights and positions."]}],"fig":"<svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Moments experiment\"><text class=\"s ac\" x=\"8\" y=\"13\">Principle of moments with a metre rule</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"10\" y=\"44\" width=\"120\" height=\"6\" rx=\"0\" /><path class=\"l\" d=\"M70 50l-9 20h18z\" /></g><text class=\"c sm\" x=\"70\" y=\"124\">Balance the rule on a</text><text class=\"c sm\" x=\"70\" y=\"136\">pivot at the 50 cm mark</text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"10\" y=\"44\" width=\"120\" height=\"6\" rx=\"0\" /><path class=\"l\" d=\"M70 50l-9 20h18z\" /><line class=\"l\" x1=\"26\" y1=\"50\" x2=\"26\" y2=\"64\"/><rect class=\"fa\" x=\"20\" y=\"64\" width=\"12\" height=\"14\" rx=\"0\" /><text class=\"r s\" x=\"16\" y=\"76\">W<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text><line class=\"l\" x1=\"92\" y1=\"50\" x2=\"92\" y2=\"66\"/><rect class=\"fa\" x=\"84\" y=\"66\" width=\"16\" height=\"20\" rx=\"0\" /><text class=\"s\" x=\"106\" y=\"82\">W<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text></g><text class=\"c sm\" x=\"70\" y=\"124\">Hang weights on both</text><text class=\"c sm\" x=\"70\" y=\"136\">sides. Move them to balance</text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"10\" y=\"38\" width=\"120\" height=\"6\" rx=\"0\" /><path class=\"l\" d=\"M70 44l-9 18h18z\" /><line class=\"l\" x1=\"26\" y1=\"44\" x2=\"26\" y2=\"58\"/><rect class=\"fa\" x=\"20\" y=\"58\" width=\"12\" height=\"14\" rx=\"0\" /><line class=\"l\" x1=\"92\" y1=\"44\" x2=\"92\" y2=\"60\"/><rect class=\"fa\" x=\"84\" y=\"60\" width=\"16\" height=\"18\" rx=\"0\" /><line class=\"q d\" x1=\"26\" y1=\"12\" x2=\"26\" y2=\"58\"/><line class=\"q d\" x1=\"70\" y1=\"12\" x2=\"70\" y2=\"38\"/><line class=\"q d\" x1=\"92\" y1=\"12\" x2=\"92\" y2=\"60\"/><line class=\"t \" x1=\"69\" y1=\"22\" x2=\"26\" y2=\"22\" marker-end=\"url(#ahT)\"/><line class=\"a \" x1=\"71\" y1=\"22\" x2=\"92\" y2=\"22\" marker-end=\"url(#ahA)\"/><text class=\"c s\" x=\"48\" y=\"16\">d<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text><text class=\"c s\" x=\"81\" y=\"16\">d<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text></g><text class=\"c sm\" x=\"70\" y=\"124\">Measure each distance</text><text class=\"c sm\" x=\"70\" y=\"136\">d<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan> and d<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan> from the pivot</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><path class=\"a th\" d=\"M18 36A16 16 0 1 1 34 52\" marker-end=\"url(#ahA)\"/><path class=\"t th\" d=\"M122 36A16 16 0 1 0 106 52\" marker-end=\"url(#ahT)\"/><text class=\"c b\" x=\"70\" y=\"42\">=</text><text class=\"c s\" x=\"34\" y=\"76\">W<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan>d<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan></text><text class=\"c s\" x=\"106\" y=\"76\">W<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan>d<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan></text></g><text class=\"c sm\" x=\"70\" y=\"124\">Moments are equal:</text><text class=\"c sm\" x=\"70\" y=\"136\">W<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan>d<tspan dy=\"3\" font-size=\"75%\">1</tspan><tspan dy=\"-3\">​</tspan> = W<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan>d<tspan dy=\"3\" font-size=\"75%\">2</tspan><tspan dy=\"-3\">​</tspan>. Repeat</text></g></svg>"}]}],"AP5":[{"num":"Paper 6","title":"Temperature and cooling: Paper 6 notes","blocks":[{"name":"How to test that the average rate of cooling decreases as the water gets closer to room temperature","bullets":["Continue taking temperatures, for a longer time (until close to room temperature).","Use a lower or a higher starting temperature of the water."]},{"name":"Precautions","bullets":["Read at right angles (perpendicular) to the scale of the thermometer, to avoid parallax error.","Stir before taking a reading, to distribute the water evenly and to make sure that all the water is at the same temperature.","Make sure the thermometer does not touch the side or the base of the beaker, which has a temperature different from that of the bulk of the liquid.",{"t":"Wait until the thermometer reading stops rising at the start, so that the maximum temperature of the liquid is recorded:","sub":["to get the highest temperature reached","to allow the liquid in the thermometer time to expand, or to allow the beaker to warm up","to allow the thermometer to reach the temperature of the hot water","to allow the thermometer (time) to respond","to make sure that the temperature has stopped rising"]}]},{"name":"How to increase the rate of cooling","bullets":["Increase the starting temperature.","Remove the lid, or use a thinner lid.","Paint the beaker black.","Stir the water.","Change the beaker to a container that is a better conductor, such as a named metal.","Increase the surface area of the water or the beaker, or use a wider beaker.","Blow air over the water surface, or use a fan.","Use a smaller volume of water."]},{"name":"Minimise thermal energy losses","bullets":["Use some form of insulation.","Add a lid.","Shield from draughts.","Use a white or shiny surface."]},{"name":"Improvements","bullets":["Lid","Stir","Thick insulation (bubble wrap)"]},{"name":"Temperature not constant","bullets":["The temperature is not constant, so the value of the cooling rate decreases.","Fix this by using a constant-temperature water bath."]},{"name":"Controlled variables","bullets":["Same volume of water.","Same material, thickness, surface area and shape of beaker.","Same room (initial water) temperature, or a named appropriate environmental condition."]},{"name":"Additional experiment to test whether more thermal energy is lost from the sides or the top of the beaker","bullets":["Repeat with a lid or cover on top, or with insulation on the sides.","Show which is more by comparing the two results."]},{"name":"Not waiting before adding cold water","bullets":["So that the temperature change is due to the cold water added, rather than heat losses to the surroundings."]},{"name":"Continuing the experiment","bullets":["Take additional readings at times beyond the last one, at least another 180 s."]},{"name":"To show results more clearly","bullets":["Use a more insulated lid.","Use a higher initial temperature."]}]},{"num":"2.2.2","title":"Specific heat capacity","blocks":[{"id":"S4","lv":"S","name":"Describe experiments to measure the specific heat capacity of a solid and a liquid","bullets":[{"t":"Solid, for example an aluminium block:","ol":true,"sub":["Measure the mass m. Put an electric heater and a thermometer into holes in the block. Insulate the block.","Record the start temperature.","Switch on the heater for a measured time t. Record V and I, or use a joulemeter.","Record the highest temperature. Δθ = final − start.","ΔE = IVt. c = ΔE ÷ (mΔθ)."]},"Liquid: same method with a known mass of liquid in an insulated beaker. Stir the liquid so the temperature is even.","The value is usually too high, because some energy goes to the surroundings. Insulation and a lid reduce this."],"fig":"<svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Specific heat capacity steps\"><text class=\"s ac\" x=\"8\" y=\"13\">Specific heat capacity of a solid</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"52\" y=\"24\" width=\"36\" height=\"30\" rx=\"3\" /><rect class=\"fl\" x=\"44\" y=\"56\" width=\"52\" height=\"8\" rx=\"3\" /><line class=\"l\" x1=\"52\" y1=\"56\" x2=\"52\" y2=\"52\"/><text class=\"s\" x=\"112\" y=\"66\">m</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Measure the mass m of</text><text class=\"c sm\" x=\"70\" y=\"136\">the metal block</text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><rect class=\"l\" x=\"48\" y=\"26\" width=\"44\" height=\"40\" rx=\"4\" style=\"stroke-dasharray:3 3\"/><rect class=\"fl\" x=\"54\" y=\"32\" width=\"32\" height=\"28\" rx=\"3\" /><line class=\"a th\" x1=\"64\" y1=\"10\" x2=\"64\" y2=\"48\"/><line class=\"q th\" x1=\"78\" y1=\"10\" x2=\"78\" y2=\"48\"/><text class=\"c s\" x=\"64\" y=\"6\">H</text><text class=\"c s\" x=\"78\" y=\"6\">θ</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Put in a heater and a</text><text class=\"c sm\" x=\"70\" y=\"136\">thermometer. Insulate</text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><rect class=\"l\" x=\"36\" y=\"28\" width=\"68\" height=\"38\" rx=\"4\" /><circle class=\"l\" cx=\"58\" cy=\"47\" r=\"10\" /><text class=\"c s\" x=\"58\" y=\"51\">V</text><circle class=\"l\" cx=\"84\" cy=\"47\" r=\"10\" /><text class=\"c s\" x=\"84\" y=\"51\">I</text><line class=\"l\" x1=\"36\" y1=\"47\" x2=\"24\" y2=\"47\"/><text class=\"c s\" x=\"70\" y=\"84\">E = IVt</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Switch on for time t.</text><text class=\"c sm\" x=\"70\" y=\"136\">Read V and I</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><rect class=\"l\" x=\"65\" y=\"6\" width=\"10\" height=\"56\" rx=\"5\" /><circle class=\"fa\" cx=\"70\" cy=\"66\" r=\"9\" /><rect class=\"fa\" x=\"68\" y=\"24\" width=\"4\" height=\"40\" rx=\"0\" /><text class=\"s\" x=\"86\" y=\"20\">θ final</text><text class=\"s\" x=\"86\" y=\"62\">θ start</text><line class=\"t \" x1=\"44\" y1=\"56\" x2=\"44\" y2=\"28\" marker-end=\"url(#ahT)\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">Record the highest</text><text class=\"c sm\" x=\"70\" y=\"136\">temperature. Δθ = rise</text></g></svg>"}]},{"num":"2.3.1","title":"Conduction","blocks":[{"id":"C1","lv":"C","name":"Describe experiments to demonstrate the properties of good thermal conductors and bad thermal conductors (thermal insulators)","bullets":[{"t":"Rods experiment:","ol":true,"sub":["Fix small wax drops or pins with wax along rods of the same size made of different materials, such as copper, steel, glass and wood.","Heat one end of each rod equally, for example in the same flame or hot water.","Time how long it takes each drop to melt or pin to fall.","The pins fall first on the best conductor."]},"Metals, such as copper, are good conductors. Non-metals, such as plastic, rubber, wood, glass and air, are bad conductors or insulators.","Thermal energy moves through the copper pipe by conduction, from the hot surface to the water."],"fig":"<svg viewBox=\"0 0 380 150\" width=\"380\" role=\"img\" aria-label=\"Conduction along a rod\"><rect class=\"fl\" x=\"40\" y=\"56\" width=\"260\" height=\"22\" rx=\"0\" /><circle class=\"fa\" cx=\"50\" cy=\"67\" r=\"4\" /><path class=\"a\" d=\"M62 104q-5-7 0-13q2 4 5 5q2-5 0-11q8 8 5 18z\" /><text class=\"c s\" x=\"62\" y=\"126\">flame</text><rect class=\"fx\" x=\"80\" y=\"78\" width=\"8\" height=\"14\" rx=\"0\" /><circle class=\"fq\" cx=\"84\" cy=\"100\" r=\"5\" /><rect class=\"fx\" x=\"130\" y=\"78\" width=\"8\" height=\"14\" rx=\"0\" /><circle class=\"fq\" cx=\"134\" cy=\"100\" r=\"5\" /><rect class=\"fx\" x=\"180\" y=\"78\" width=\"8\" height=\"14\" rx=\"0\" /><circle class=\"fq\" cx=\"184\" cy=\"100\" r=\"5\" /><rect class=\"fx\" x=\"230\" y=\"78\" width=\"8\" height=\"14\" rx=\"0\" /><circle class=\"fq\" cx=\"234\" cy=\"100\" r=\"5\" /><rect class=\"fx\" x=\"280\" y=\"78\" width=\"8\" height=\"14\" rx=\"0\" /><circle class=\"fq\" cx=\"284\" cy=\"100\" r=\"5\" /><text class=\"c s\" x=\"190\" y=\"128\">wax drops off the nearer pin first</text><text class=\"c s\" x=\"190\" y=\"142\">good conductor: the rod conducts</text><line class=\"a \" x1=\"60\" y1=\"20\" x2=\"290\" y2=\"20\" marker-end=\"url(#ahA)\"/><text class=\"c s\" x=\"175\" y=\"14\">energy passes along the rod</text></svg><svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Conductor experiment\"><text class=\"s ac\" x=\"8\" y=\"13\">Comparing thermal conductors with rods and wax</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><path class=\"l\" d=\"M70 40L41.7 11.7\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L41.7 11.7\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"60.1\" cy=\"30.1\" r=\"2.6\" /><circle class=\"fx\" cx=\"53\" cy=\"23\" r=\"2.6\" /><circle class=\"fx\" cx=\"46\" cy=\"16\" r=\"2.6\" /><text class=\"r sm\" x=\"38.2\" y=\"7.2\">copper</text><path class=\"l\" d=\"M70 40L98.3 11.7\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L98.3 11.7\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"79.9\" cy=\"30.1\" r=\"2.6\" /><circle class=\"fx\" cx=\"87\" cy=\"23\" r=\"2.6\" /><circle class=\"fx\" cx=\"94\" cy=\"16\" r=\"2.6\" /><text class=\" sm\" x=\"101.8\" y=\"7.2\">steel</text><path class=\"l\" d=\"M70 40L41.7 68.3\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L41.7 68.3\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"60.1\" cy=\"49.9\" r=\"2.6\" /><circle class=\"fx\" cx=\"53\" cy=\"57\" r=\"2.6\" /><circle class=\"fx\" cx=\"46\" cy=\"64\" r=\"2.6\" /><text class=\"r sm\" x=\"38.2\" y=\"79.8\">glass</text><path class=\"l\" d=\"M70 40L98.3 68.3\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L98.3 68.3\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"79.9\" cy=\"49.9\" r=\"2.6\" /><circle class=\"fx\" cx=\"87\" cy=\"57\" r=\"2.6\" /><circle class=\"fx\" cx=\"94\" cy=\"64\" r=\"2.6\" /><text class=\" sm\" x=\"101.8\" y=\"79.8\">wood</text><circle class=\"fx\" cx=\"70\" cy=\"40\" r=\"3\" /></g><text class=\"c sm\" x=\"70\" y=\"124\">Rods of equal size: copper,</text><text class=\"c sm\" x=\"70\" y=\"136\">steel, glass, wood. Wax drops</text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><path class=\"l\" d=\"M70 40L41.7 11.7\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L41.7 11.7\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"60.1\" cy=\"30.1\" r=\"2.6\" /><circle class=\"fx\" cx=\"53\" cy=\"23\" r=\"2.6\" /><circle class=\"fx\" cx=\"46\" cy=\"16\" r=\"2.6\" /><text class=\"r sm\" x=\"38.2\" y=\"7.2\">copper</text><path class=\"l\" d=\"M70 40L98.3 11.7\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L98.3 11.7\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"79.9\" cy=\"30.1\" r=\"2.6\" /><circle class=\"fx\" cx=\"87\" cy=\"23\" r=\"2.6\" /><circle class=\"fx\" cx=\"94\" cy=\"16\" r=\"2.6\" /><text class=\" sm\" x=\"101.8\" y=\"7.2\">steel</text><path class=\"l\" d=\"M70 40L41.7 68.3\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L41.7 68.3\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"60.1\" cy=\"49.9\" r=\"2.6\" /><circle class=\"fx\" cx=\"53\" cy=\"57\" r=\"2.6\" /><circle class=\"fx\" cx=\"46\" cy=\"64\" r=\"2.6\" /><text class=\"r sm\" x=\"38.2\" y=\"79.8\">glass</text><path class=\"l\" d=\"M70 40L98.3 68.3\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L98.3 68.3\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"79.9\" cy=\"49.9\" r=\"2.6\" /><circle class=\"fx\" cx=\"87\" cy=\"57\" r=\"2.6\" /><circle class=\"fx\" cx=\"94\" cy=\"64\" r=\"2.6\" /><text class=\" sm\" x=\"101.8\" y=\"79.8\">wood</text><path class=\"a\" d=\"M70 36q-5-7 0-13q2 4 5 5q2-5 0-11q8 8 5 18z\" /></g><text class=\"c sm\" x=\"70\" y=\"124\">Heat the joined ends of all</text><text class=\"c sm\" x=\"70\" y=\"136\">rods equally with one flame</text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><path class=\"l\" d=\"M70 40L41.7 11.7\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L41.7 11.7\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fa\" cx=\"60.1\" cy=\"40.1\" r=\"2.6\" /><circle class=\"fa\" cx=\"53\" cy=\"33\" r=\"2.6\" /><circle class=\"fa\" cx=\"46\" cy=\"26\" r=\"2.6\" /><text class=\"r sm\" x=\"38.2\" y=\"7.2\">copper</text><path class=\"l\" d=\"M70 40L98.3 11.7\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L98.3 11.7\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fa\" cx=\"79.9\" cy=\"40.1\" r=\"2.6\" /><circle class=\"fa\" cx=\"87\" cy=\"33\" r=\"2.6\" /><circle class=\"fx\" cx=\"94\" cy=\"16\" r=\"2.6\" /><text class=\" sm\" x=\"101.8\" y=\"7.2\">steel</text><path class=\"l\" d=\"M70 40L41.7 68.3\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L41.7 68.3\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fa\" cx=\"60.1\" cy=\"59.9\" r=\"2.6\" /><circle class=\"fx\" cx=\"53\" cy=\"57\" r=\"2.6\" /><circle class=\"fx\" cx=\"46\" cy=\"64\" r=\"2.6\" /><text class=\"r sm\" x=\"38.2\" y=\"79.8\">glass</text><path class=\"l\" d=\"M70 40L98.3 68.3\" style=\"stroke-width:7\"/><path class=\"l\" d=\"M70 40L98.3 68.3\" style=\"stroke:#A2CEC5;stroke-width:4.4\"/><circle class=\"fx\" cx=\"79.9\" cy=\"49.9\" r=\"2.6\" /><circle class=\"fx\" cx=\"87\" cy=\"57\" r=\"2.6\" /><circle class=\"fx\" cx=\"94\" cy=\"64\" r=\"2.6\" /><text class=\" sm\" x=\"101.8\" y=\"79.8\">wood</text><path class=\"a\" d=\"M70 36q-5-7 0-13q2 4 5 5q2-5 0-11q8 8 5 18z\" /></g><text class=\"c sm\" x=\"70\" y=\"124\">Time how long each drop</text><text class=\"c sm\" x=\"70\" y=\"136\">takes to melt and fall</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><text class=\"c s\" x=\"70\" y=\"24\">copper: first</text><text class=\"c s\" x=\"70\" y=\"42\">steel</text><text class=\"c s\" x=\"70\" y=\"58\">glass</text><text class=\"c s\" x=\"70\" y=\"74\">wood: last</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Most drops fall from the</text><text class=\"c sm\" x=\"70\" y=\"136\">best conductor, copper</text></g></svg>"}]},{"num":"2.3.2","title":"Convection","blocks":[{"id":"C2","lv":"C","name":"Explain convection in liquids and gases in terms of density changes and describe experiments to illustrate convection","bullets":[{"t":"How it works:","ol":true,"sub":["The fluid near the heat source is heated. Particles move faster and spread out.","The heated fluid expands, so its density decreases. It rises.","Cooler, denser fluid sinks to take its place.","This makes a convection current."]},"Experiment, liquid: drop a potassium manganate(VII) crystal at the bottom edge of a beaker of water. Heat below it. Purple streams rise above the heat, move across and sink at the other side.","Experiment, gas: hold smoke from a smouldering straw near a candle or a box with a chimney. The smoke shows the air flow.","In a water tank, heated water expands and becomes less dense, so it rises. The hot water is at the top of the tank."],"fig":"<svg viewBox=\"0 0 320 195\" width=\"320\" role=\"img\" aria-label=\"Convection current\"><rect class=\"l\" x=\"60\" y=\"40\" width=\"200\" height=\"120\" rx=\"6\" /><rect class=\"fl\" x=\"61\" y=\"60\" width=\"198\" height=\"99\" rx=\"0\" /><rect class=\"fa\" x=\"140\" y=\"160\" width=\"40\" height=\"8\" rx=\"0\" /><line class=\"a \" x1=\"160\" y1=\"148\" x2=\"160\" y2=\"86\" marker-end=\"url(#ahA)\"/><path class=\"t\" d=\"M160 86Q160 66 120 66Q82 66 82 104V124Q82 152 130 152\" marker-end=\"url(#ahT)\"/><path class=\"t\" d=\"M160 86Q160 66 200 66Q238 66 238 104V124Q238 152 190 152\" marker-end=\"url(#ahT)\"/><text class=\"c s\" x=\"160\" y=\"30\">hot liquid: less dense, rises</text><text class=\"c s\" x=\"160\" y=\"186\">cooler liquid: denser, sinks</text></svg><svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Convection experiment\"><text class=\"s ac\" x=\"8\" y=\"13\">Showing convection in a liquid and a gas</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"42\" y=\"7.800000000000001\" width=\"56\" height=\"42.199999999999996\" rx=\"0\" /><path class=\"l\" d=\"M40 0V52H100V0\" /><circle class=\"fa\" cx=\"70\" cy=\"48\" r=\"3\" /></g><text class=\"c sm\" x=\"70\" y=\"124\">Drop a crystal of KMnO<tspan dy=\"3\" font-size=\"75%\">4</tspan><tspan dy=\"-3\">​</tspan></text><text class=\"c sm\" x=\"70\" y=\"136\">at the bottom of the water</text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"42\" y=\"7.800000000000001\" width=\"56\" height=\"42.199999999999996\" rx=\"0\" /><path class=\"l\" d=\"M40 0V52H100V0\" /><circle class=\"fa\" cx=\"70\" cy=\"48\" r=\"3\" /><path class=\"a\" d=\"M70 74q-5-7 0-13q2 4 5 5q2-5 0-11q8 8 5 18z\" /></g><text class=\"c sm\" x=\"70\" y=\"124\">Heat below the crystal</text><text class=\"c sm\" x=\"70\" y=\"136\">with a small flame</text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"42\" y=\"7.800000000000001\" width=\"56\" height=\"42.199999999999996\" rx=\"0\" /><path class=\"l\" d=\"M40 0V52H100V0\" /><path class=\"a\" d=\"M70 46C70 8 92 8 92 40\" marker-end=\"url(#ahA)\"/><path class=\"a\" d=\"M70 74q-5-7 0-13q2 4 5 5q2-5 0-11q8 8 5 18z\" /></g><text class=\"c sm\" x=\"70\" y=\"124\">Purple streams rise, move</text><text class=\"c sm\" x=\"70\" y=\"136\">across and sink</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><line class=\"l\" x1=\"56\" y1=\"16\" x2=\"56\" y2=\"80\"/><line class=\"l\" x1=\"84\" y1=\"16\" x2=\"84\" y2=\"54\"/><line class=\"l th\" x1=\"38\" y1=\"80\" x2=\"102\" y2=\"80\"/><path class=\"a\" d=\"M70 79q-5-7 0-13q2 4 5 5q2-5 0-11q8 8 5 18z\" /><line class=\"a \" x1=\"70\" y1=\"60\" x2=\"70\" y2=\"4\" marker-end=\"url(#ahA)\"/><line class=\"t \" x1=\"126\" y1=\"68\" x2=\"88\" y2=\"68\" marker-end=\"url(#ahT)\"/><text class=\"c sm\" x=\"122\" y=\"60\">air in</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Gas: smoke from a straw</text><text class=\"c sm\" x=\"70\" y=\"136\">rises up the chimney</text></g></svg>"}]},{"num":"2.3.3","title":"Radiation","blocks":[{"id":"S7","lv":"S","name":"Describe experiments to distinguish between good and bad emitters of infrared radiation","bullets":[{"t":"Leslie cube:","ol":true,"sub":["Fill a metal cube with hot water. The sides are dull black, shiny black, dull white and shiny silver.","Place an infrared detector or thermometer the same distance from each side.","Compare readings. The dull black side gives the highest reading, so it is the best emitter."]},"Alternative: two identical cans, one dull black and one shiny, filled with equal volumes of hot water at the same start temperature. The black can cools faster."],"fig":"<svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Leslie cube experiment\"><text class=\"s ac\" x=\"8\" y=\"13\">Leslie cube: good and bad emitters of infrared</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"72.66666666666667\" y=\"28\" width=\"44\" height=\"44\" rx=\"1\" /><path class=\"fl\" d=\"M72.66666666666667 28L86.66666666666667 14H130.66666666666669L116.66666666666667 28Z\" style=\"fill-opacity:.5\"/><path class=\"fl\" d=\"M116.66666666666667 28L130.66666666666669 14V58L116.66666666666667 72Z\" style=\"fill-opacity:.75\"/><line class=\"a \" x1=\"134.66666666666669\" y1=\"2\" x2=\"102.66666666666667\" y2=\"24\" marker-end=\"url(#ahA)\"/><text class=\"r s\" x=\"64.66666666666667\" y=\"12\">hot water</text></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Fill the metal cube with</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">hot water</text></g><g transform=\"translate(205.33333333333334,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><rect class=\"fl\" x=\"78.66666666666667\" y=\"32\" width=\"32\" height=\"32\" rx=\"1\" /><path class=\"fl\" d=\"M78.66666666666667 32L88.66666666666667 22H120.66666666666667L110.66666666666667 32Z\" style=\"fill-opacity:.5\"/><path class=\"fl\" d=\"M110.66666666666667 32L120.66666666666667 22V54L110.66666666666667 64Z\" style=\"fill-opacity:.75\"/><circle class=\"l\" cx=\"42.66666666666667\" cy=\"48\" r=\"7\" /><line class=\"q d\" x1=\"49.66666666666667\" y1=\"48\" x2=\"76.66666666666667\" y2=\"48\"/><circle class=\"l\" cx=\"150.66666666666669\" cy=\"38\" r=\"7\" /><line class=\"q d\" x1=\"143.66666666666669\" y1=\"38\" x2=\"122.66666666666667\" y2=\"38\"/><circle class=\"l\" cx=\"94.66666666666667\" cy=\"6\" r=\"6\" /><line class=\"q d\" x1=\"94.66666666666667\" y1=\"12\" x2=\"94.66666666666667\" y2=\"22\"/><circle class=\"l\" cx=\"90.66666666666667\" cy=\"82\" r=\"6\" /><line class=\"q d\" x1=\"90.66666666666667\" y1=\"76\" x2=\"90.66666666666667\" y2=\"66\"/></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Put a detector the same</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">distance from each side</text></g><g transform=\"translate(402.6666666666667,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><line class=\"l\" x1=\"54.66666666666667\" y1=\"70\" x2=\"138.66666666666669\" y2=\"70\"/><rect class=\"fa\" x=\"58.66666666666667\" y=\"8\" width=\"14\" height=\"62\" rx=\"0\" /><rect class=\"ft\" x=\"76.66666666666667\" y=\"44\" width=\"14\" height=\"26\" rx=\"0\" /><rect class=\"fq\" x=\"94.66666666666667\" y=\"52\" width=\"14\" height=\"18\" rx=\"0\" /><rect class=\"fq\" x=\"112.66666666666667\" y=\"58\" width=\"14\" height=\"12\" rx=\"0\" /></g><text class=\"c sm\" x=\"94.66666666666667\" y=\"124\">Bars: dull black, shiny black,</text><text class=\"c sm\" x=\"94.66666666666667\" y=\"136\">white, silver. Black is highest</text></g></svg>"},{"id":"S8","lv":"S","name":"Describe experiments to distinguish between good and bad absorbers of infrared radiation","bullets":[{"t":"Method:","ol":true,"sub":["Place two identical metal plates, one dull black and one shiny, at equal distances from a radiant heater.","Fix a drop of wax or a thermometer on the back of each.","The wax on the black plate melts first, so black is the better absorber."]}],"fig":"<svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Absorber experiment\"><text class=\"s ac\" x=\"8\" y=\"13\">Good and bad absorbers of infrared</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><rect class=\"fx\" x=\"88.66666666666667\" y=\"12\" width=\"8\" height=\"30\" rx=\"0\" /><rect class=\"l\" x=\"88.66666666666667\" y=\"50\" width=\"8\" height=\"30\" rx=\"0\" /><path class=\"a\" d=\"M54.66666666666667 12L59.66666666666667 13.7L49.66666666666667 17.1L59.66666666666667 20.5L49.66666666666667 23.9L59.66666666666667 27.3L49.66666666666667 30.7L59.66666666666667 34.1L49.66666666666667 37.5L59.66666666666667 40.9L49.66666666666667 44.3L59.66666666666667 47.7L49.66666666666667 51.1L59.66666666666667 54.5L49.66666666666667 57.9L59.66666666666667 61.3L49.66666666666667 64.7L59.66666666666667 68.1L49.66666666666667 71.5L59.66666666666667 74.9L49.66666666666667 78.3L54.66666666666667 80\" /></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Two identical plates, one</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">dull black, one shiny</text></g><g transform=\"translate(205.33333333333334,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><rect class=\"fx\" x=\"88.66666666666667\" y=\"12\" width=\"8\" height=\"30\" rx=\"0\" /><rect class=\"l\" x=\"88.66666666666667\" y=\"50\" width=\"8\" height=\"30\" rx=\"0\" /><path class=\"a\" d=\"M54.66666666666667 12L59.66666666666667 13.7L49.66666666666667 17.1L59.66666666666667 20.5L49.66666666666667 23.9L59.66666666666667 27.3L49.66666666666667 30.7L59.66666666666667 34.1L49.66666666666667 37.5L59.66666666666667 40.9L49.66666666666667 44.3L59.66666666666667 47.7L49.66666666666667 51.1L59.66666666666667 54.5L49.66666666666667 57.9L59.66666666666667 61.3L49.66666666666667 64.7L59.66666666666667 68.1L49.66666666666667 71.5L59.66666666666667 74.9L49.66666666666667 78.3L54.66666666666667 80\" /><circle class=\"fq\" cx=\"102.66666666666667\" cy=\"27\" r=\"3\" /><circle class=\"fq\" cx=\"102.66666666666667\" cy=\"65\" r=\"3\" /><line class=\"a \" x1=\"60.66666666666667\" y1=\"20\" x2=\"82.66666666666667\" y2=\"24\" marker-end=\"url(#ahA)\"/><line class=\"a \" x1=\"60.66666666666667\" y1=\"70\" x2=\"82.66666666666667\" y2=\"66\" marker-end=\"url(#ahA)\"/></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Equal distances from the</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">heater. Wax on the back</text></g><g transform=\"translate(402.6666666666667,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><rect class=\"fx\" x=\"88.66666666666667\" y=\"12\" width=\"8\" height=\"30\" rx=\"0\" /><rect class=\"l\" x=\"88.66666666666667\" y=\"50\" width=\"8\" height=\"30\" rx=\"0\" /><path class=\"a\" d=\"M54.66666666666667 12L59.66666666666667 13.7L49.66666666666667 17.1L59.66666666666667 20.5L49.66666666666667 23.9L59.66666666666667 27.3L49.66666666666667 30.7L59.66666666666667 34.1L49.66666666666667 37.5L59.66666666666667 40.9L49.66666666666667 44.3L59.66666666666667 47.7L49.66666666666667 51.1L59.66666666666667 54.5L49.66666666666667 57.9L59.66666666666667 61.3L49.66666666666667 64.7L59.66666666666667 68.1L49.66666666666667 71.5L59.66666666666667 74.9L49.66666666666667 78.3L54.66666666666667 80\" /><circle class=\"fq\" cx=\"102.66666666666667\" cy=\"44\" r=\"3\" /><circle class=\"fq\" cx=\"102.66666666666667\" cy=\"65\" r=\"3\" /><line class=\"t \" x1=\"108.66666666666667\" y1=\"30\" x2=\"108.66666666666667\" y2=\"42\" marker-end=\"url(#ahT)\"/></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">The wax on the black</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">plate melts first</text></g></svg>"}]},{"num":"2.3.4","title":"Consequences of thermal energy transfer","blocks":[{"id":"C1","lv":"C","name":"Explain some of the basic everyday applications and consequences of conduction, convection and radiation, including: (a) heating objects such as kitchen pans (b) heating a room by convection","bullets":["(a) Kitchen pan: metal base conducts thermal energy from the stove to the food. The handle is plastic or wood, an insulator.","In a pan of water on a stove, heat passes through the metal pan by conduction only. The water is then heated by convection.","(b) A heater warms the air next to it. This air expands, becomes less dense and rises. Cooler air sinks and flows to the heater. A convection current heats the whole room. Heaters are put low, air conditioners high.","Other examples: double glazing traps air, an insulator. Loft insulation traps air to stop convection. A vacuum flask reduces conduction, convection and radiation.","Read a thermometer at eye level, perpendicular to the scale. Stir the water before each reading, and keep the bulb away from the walls of the beaker.",{"t":"Cooling experiment: remove the lid to cool faster, or use a wider surface.","sub":["A thinner lid, a black beaker, stirring and a smaller volume of water also change the rate, but check the question before you suggest a change.","Take readings until the temperature stops falling, so that the reading shows the full cooling. Record the start at 0 s. Do not start at 30 s."]},"§ Controls in a cooling experiment: use the same volume of water, the same material, thickness, surface area and shape of beaker, and the same room temperature, or another named environmental condition."],"fig":"<svg viewBox=\"0 0 430 215\" width=\"430\" role=\"img\" aria-label=\"Vacuum flask\"><path class=\"l th\" d=\"M110 30V170Q110 192 132 192H228Q250 192 250 170V30\" /><path class=\"l th\" d=\"M128 30V166Q128 176 138 176H222Q232 176 232 166V30\" /><line class=\"l th\" x1=\"110\" y1=\"30\" x2=\"128\" y2=\"30\"/><line class=\"l th\" x1=\"232\" y1=\"30\" x2=\"250\" y2=\"30\"/><rect class=\"fl\" x=\"129\" y=\"66\" width=\"102\" height=\"109\" rx=\"0\" /><rect class=\"fx\" x=\"128\" y=\"30\" width=\"104\" height=\"28\" rx=\"0\" /><rect class=\"fx\" x=\"114\" y=\"14\" width=\"132\" height=\"16\" rx=\"4\" /><line class=\"l \" x1=\"300\" y1=\"22\" x2=\"248\" y2=\"22\" marker-end=\"url(#ah)\"/><text class=\"s\" x=\"306\" y=\"18\">stopper fits the</text><text class=\"s\" x=\"306\" y=\"30\">neck, stops convection</text><text class=\"s\" x=\"306\" y=\"42\">and evaporation</text><line class=\"l \" x1=\"300\" y1=\"86\" x2=\"236\" y2=\"86\" marker-end=\"url(#ah)\"/><text class=\"s\" x=\"306\" y=\"84\">silvered walls</text><text class=\"s\" x=\"306\" y=\"96\">reflect radiation</text><line class=\"l \" x1=\"300\" y1=\"132\" x2=\"240\" y2=\"132\" marker-end=\"url(#ah)\"/><text class=\"s\" x=\"306\" y=\"130\">vacuum gap: no</text><text class=\"s\" x=\"306\" y=\"142\">conduction or</text><text class=\"s\" x=\"306\" y=\"154\">convection</text><line class=\"q \" x1=\"80\" y1=\"110\" x2=\"126\" y2=\"110\" marker-end=\"url(#ahQ)\"/><text class=\"r s\" x=\"76\" y=\"108\">hot liquid</text></svg>","qs":[{"sess":"m23","at":"2.3.4","pt":"C1","src":"m23 · Paper 62 · Q2(a)(ii)","q":"A student measures the room temperature with a thermometer. Describe one precaution that the student takes to ensure that this temperature reading is as accurate as possible.","m":1,"ms":["view (scale reading) perpendicularly / owtte"],"ex":["Perpendicular viewing of the temperature scale (the only acceptable response) was often correctly mentioned but was sometimes negated by references to waiting for the temperature to stop rising or ensuring that the thermometer was not touching the side of the beaker. Candidates should consider the situation described rather than quoting from a learned set of techniques."]},{"sess":"m23","at":"2.3.4","pt":"C1","src":"m23 · Paper 62 · Q2(b)–(e)","q":"A student investigates the cooling of 100 cm³ of hot water in a beaker. In Experiment A the water starts at 92.0 °C. In Experiment B she waits until the initial temperature θB is the same as θA at 90 s in Experiment A. Readings are taken every 30 s.","tbl":{"head":["t / s","0","30","60","90","120","150","180"],"rows":[["θA / °C","92.0","89.5","87.0","85.0","83.5","82.0","80.0"],["θB / °C","","83.5","81.5","79.5","78.0","76.5","75.0"]]},"parts":[["Record the initial temperature θB for Experiment B.",1],["Write a conclusion stating how the temperature at t = 0 s affects the rate of cooling of the water. Justify your answer by reference to values from the results.",2],["Calculate the average cooling rate x₁ during the second half of Experiment A, x₁ = (θA90 − θA180) ÷ 90 s, with unit.",1],["Calculate the average cooling rate x₂ during the first half of Experiment B, x₂ = (θB0 − θB90) ÷ 90 s.",1],["A student suggests that x₁ and x₂ should be the same. State whether your results support this and justify your statement.",2],["State two variables which must be controlled so that the comparison of x₁ and x₂ is valid.",2]],"m":9,"ms":["(b) θB = 85.0 seen in table at t = 0 s","(c) statement matching readings in table","comparison of temperature changes over 180 s, matching statement","(d)(i) x₁ = 0.056 and x₂ present","(d)(ii) unit °C / s","(d)(iii) statement matching results","justification referencing ‘limits of experimental accuracy’ with values quoted",{"h":"(e) two suitable controls, e.g.:","items":["same volume of water","same material / thickness / surface area / shape of beaker","same room temp / named appropriate environmental condition"]}],"ex":["(b) The most common error was to enter the same starting temperature as the first experiment.","(c) Most candidates answered well, making the connection between a higher starting temperature and a greater rate of cooling. However, some did not give values for the comparative temperature changes over 180 s and so could not gain full credit.","(d)(iii) Many candidates recognised that the values for the two cooling rates were within the limits of experimental accuracy and gave the values in support of this. Some calculated the percentage difference to show that they were within 10 per cent of each other but others did not show the values at all.","(e) Many candidates were able to suggest suitable variables to be controlled, generally including the volume of water, reference to the thickness or surface area of the beaker or a suitable environmental condition such as room temperature."]}]}]}],"AP6":[{"num":"Paper 6","title":"Ray tracing and lens images: Paper 6 notes","blocks":[{"name":"Ray trace: precautions","bullets":["View the bases of the pins.",{"t":"Place the pins far apart.","sub":[{"t":"They must be more than 5 cm apart.","sub":["If less than 5 cm, say: no, the distance is not suitable and is too close. The pins must be as far apart as possible.","Greater accuracy and it is easier to line up the pins."]}]},"Make sure the pins are vertical.","Use a sharp pencil.","Draw thin lines.","Use thin pins."]},{"name":"Ray trace: difficulties","bullets":["It is difficult to judge the exact lining up (alignment) of the pins.","It is difficult to place the pins accurately.","The pins are too thick.","The thickness of the light rays or the mirror makes it difficult to align the incident ray and to place the crosses accurately.","It is difficult to judge the centre of the ray."]},{"name":"Pinhole and lens: get the image as focused and accurate as possible","bullets":["Move the screen, lens or object slowly backwards and forwards.",{"t":"Use a darkened room.","sub":["There is a better contrast between the image and the rest of the screen.","The edges of the image are sharper, more visible and easier to view."]}]},{"name":"Pinhole and lens: precautions","bullets":["Mark the base of the lens on the holder.","Clamp the rule to the bench.","Keep the lens, the screen and the object upright, parallel, perpendicular to the bench and at the same height.","Use a darkened room and an illuminated or bright object.","View the base perpendicularly."]},{"name":"Pinhole and lens: difficulties","bullets":[{"t":"The height of the image becomes very small, which is difficult to measure. This means a greater percentage uncertainty, or the image is (small and) difficult to focus.","sub":["Use a larger, brighter object to overcome the difficulty, or mark the top and bottom of the image and measure afterwards."]},{"t":"A hand or ruler gets in the way of the light.","sub":["Use a translucent screen, or measure from the back, to overcome the difficulty."]},{"t":"The image is difficult to see.","sub":["Carry out the experiment in a darkened room, away from bright lights."]},{"t":"The (metre) rule moves.","sub":["Clamp the rule, or tape it to the bench."]},{"t":"It is difficult to find the centre of the lens.","sub":["Use a marked lens holder."]}]}]},{"num":"3.2.2","title":"Refraction of light","blocks":[{"id":"C5","lv":"C","name":"Describe internal reflection and total internal reflection using both experimental and everyday examples","bullets":["Total internal reflection happens when light goes from a denser to a less dense medium, such as glass to air, and the angle of incidence is greater than the critical angle. All light reflects back.","Experiment: shine a ray into the curved side of a semicircular block towards the centre. Increase the angle. Above the critical angle, the ray reflects totally."],"fig":"<svg viewBox=\"0 0 520 182\" width=\"520\" role=\"img\" aria-label=\"Critical angle and total internal reflection\"><line class=\"l th\" x1=\"0\" y1=\"90\" x2=\"140\" y2=\"90\"/><line class=\"q d\" x1=\"70\" y1=\"40\" x2=\"70\" y2=\"150\"/><text class=\"s\" x=\"4\" y=\"78\">air</text><text class=\"s\" x=\"4\" y=\"108\">glass</text><line class=\"l th\" x1=\"190\" y1=\"90\" x2=\"330\" y2=\"90\"/><line class=\"q d\" x1=\"260\" y1=\"40\" x2=\"260\" y2=\"150\"/><text class=\"s\" x=\"194\" y=\"78\">air</text><text class=\"s\" x=\"194\" y=\"108\">glass</text><line class=\"l th\" x1=\"370\" y1=\"90\" x2=\"510\" y2=\"90\"/><line class=\"q d\" x1=\"440\" y1=\"40\" x2=\"440\" y2=\"150\"/><text class=\"s\" x=\"374\" y=\"78\">air</text><text class=\"s\" x=\"374\" y=\"108\">glass</text><line class=\"a \" x1=\"35\" y1=\"150\" x2=\"68\" y2=\"92\" marker-end=\"url(#ahA)\"/><line class=\"a \" x1=\"72\" y1=\"90\" x2=\"130\" y2=\"40\" marker-end=\"url(#ahA)\"/><text class=\"c s\" x=\"70\" y=\"170\">i < c: ray refracts out</text><line class=\"a \" x1=\"205\" y1=\"150\" x2=\"258\" y2=\"92\" marker-end=\"url(#ahA)\"/><line class=\"a \" x1=\"262\" y1=\"90\" x2=\"328\" y2=\"90\" marker-end=\"url(#ahA)\"/><text class=\"c s\" x=\"260\" y=\"170\">i = c: along the surface</text><line class=\"a \" x1=\"380\" y1=\"150\" x2=\"438\" y2=\"92\" marker-end=\"url(#ahA)\"/><line class=\"a \" x1=\"442\" y1=\"92\" x2=\"500\" y2=\"150\" marker-end=\"url(#ahA)\"/><text class=\"c s\" x=\"440\" y=\"170\">i > c: total internal refl.</text></svg>"}]},{"num":"3.4 B","title":"Measuring sound, loudness, pitch, echoes and ultrasound","blocks":[{"id":"C6","lv":"C","name":"Describe a method involving a measurement of distance and time for determining the speed of sound in air","bullets":[{"t":"Echo method:","ol":true,"sub":["Stand a measured distance, for example 100 m, from a large wall. Measure with a tape measure.","Clap and time the echo. Better: clap in rhythm with the echoes and time 20 claps.","The sound travels to the wall and back: distance = 2 × 100 m.","v = 2d ÷ t. Repeat and average."]},"Two-observer method: one person makes a flash and a bang far away. The other starts a stopwatch at the flash and stops it at the bang. v = d ÷ t."],"fig":"<svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Echo experiment\"><text class=\"s ac\" x=\"8\" y=\"13\">Speed of sound by an echo</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><circle class=\"l\" cx=\"24\" cy=\"24\" r=\"5\" /><line class=\"l\" x1=\"24\" y1=\"29\" x2=\"24\" y2=\"48\"/><line class=\"l\" x1=\"16\" y1=\"36\" x2=\"32\" y2=\"36\"/><line class=\"l\" x1=\"24\" y1=\"48\" x2=\"18\" y2=\"62\"/><line class=\"l\" x1=\"24\" y1=\"48\" x2=\"30\" y2=\"62\"/><rect class=\"fl\" x=\"118\" y=\"6\" width=\"10\" height=\"78\" rx=\"0\" /><line class=\"l \" x1=\"34\" y1=\"84\" x2=\"116\" y2=\"84\" marker-end=\"url(#ah)\"/><line class=\"l \" x1=\"116\" y1=\"84\" x2=\"34\" y2=\"84\" marker-end=\"url(#ah)\"/><text class=\"c s\" x=\"70\" y=\"78\">d</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Stand about 100 m from a</text><text class=\"c sm\" x=\"70\" y=\"136\">large wall. Measure d</text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><circle class=\"l\" cx=\"24\" cy=\"24\" r=\"5\" /><line class=\"l\" x1=\"24\" y1=\"29\" x2=\"24\" y2=\"48\"/><line class=\"l\" x1=\"16\" y1=\"36\" x2=\"32\" y2=\"36\"/><line class=\"l\" x1=\"24\" y1=\"48\" x2=\"18\" y2=\"62\"/><line class=\"l\" x1=\"24\" y1=\"48\" x2=\"30\" y2=\"62\"/><rect class=\"fl\" x=\"118\" y=\"6\" width=\"10\" height=\"78\" rx=\"0\" /><path class=\"t\" d=\"M40 24q6 14 0 28\" /><path class=\"t\" d=\"M50 24q6 14 0 28\" /><path class=\"t\" d=\"M60 24q6 14 0 28\" /><line class=\"t \" x1=\"78\" y1=\"38\" x2=\"110\" y2=\"38\" marker-end=\"url(#ahT)\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">Clap. Sound goes to the</text><text class=\"c sm\" x=\"70\" y=\"136\">wall</text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><circle class=\"l\" cx=\"24\" cy=\"24\" r=\"5\" /><line class=\"l\" x1=\"24\" y1=\"29\" x2=\"24\" y2=\"48\"/><line class=\"l\" x1=\"16\" y1=\"36\" x2=\"32\" y2=\"36\"/><line class=\"l\" x1=\"24\" y1=\"48\" x2=\"18\" y2=\"62\"/><line class=\"l\" x1=\"24\" y1=\"48\" x2=\"30\" y2=\"62\"/><rect class=\"fl\" x=\"118\" y=\"6\" width=\"10\" height=\"78\" rx=\"0\" /><path class=\"a\" d=\"M100 24q-6 14 0 28\" /><path class=\"a\" d=\"M90 24q-6 14 0 28\" /><path class=\"a\" d=\"M80 24q-6 14 0 28\" /><line class=\"a \" x1=\"110\" y1=\"50\" x2=\"48\" y2=\"50\" marker-end=\"url(#ahA)\"/></g><text class=\"c sm\" x=\"70\" y=\"124\">The echo comes back.</text><text class=\"c sm\" x=\"70\" y=\"136\">Clap in time with it</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><circle class=\"l\" cx=\"70\" cy=\"38\" r=\"28\" /><line class=\"a th\" x1=\"70\" y1=\"38\" x2=\"80\" y2=\"26\"/><rect class=\"fl\" x=\"66\" y=\"4\" width=\"8\" height=\"6\" rx=\"0\" /><text class=\"c s\" x=\"70\" y=\"80\">v = 2d ÷ t</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Time 20 claps: t. Sound</text><text class=\"c sm\" x=\"70\" y=\"136\">travels 2d: v = 2d ÷ t</text></g></svg>"}]}],"AP7":[{"num":"Paper 6","title":"Electricity: Paper 6 notes","blocks":[{"name":"Importance of a variable resistor or potentiometer","bullets":["You can obtain a continuous set of values.","It is more straightforward to change the current.","You can obtain more values easily.","You can plot a smoother graph.","It gives an average value."]},{"name":"Inaccuracies","bullets":["It is difficult to position the crocodile clip accurately.","The connection with the crocodile clip is inconsistent.","The resistance wire is not uniform.","It is difficult to interpolate readings between graduations.","It is difficult to measure the wire to the nearest mm."]},{"name":"Zero current","bullets":["The diode, power supply or ammeter is connected the wrong way around (flipped, in the wrong direction)."]},{"name":"Change to the apparatus if overheating occurs","bullets":["Reduce the e.m.f. of the power supply.","Use an additional series (protective) resistor to reduce the current.","Connect to a longer wire.","Use a resistor of greater value.","Switch off the circuit between taking readings."]},{"name":"Why is a resistor used throughout the experiment?","bullets":["To limit the current."]}]},{"num":"4.2.1","title":"Electric charge","blocks":[{"id":"C5","lv":"C","name":"Describe an experiment to distinguish between electrical conductors and insulators","bullets":["Connect a cell, a lamp and two crocodile clips in series. Clip the test material between the clips.","If the lamp lights, or an ammeter shows a current, the material is a conductor. If not, it is an insulator."],"fig":"<svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Conductor and insulator test\"><text class=\"s ac\" x=\"8\" y=\"13\">Conductor or insulator?</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><path class=\"l\" d=\"M80.66666666666667 20H48.66666666666667V70H140.66666666666669V20H108.66666666666667\" /><rect class=\"fl\" x=\"89.66666666666667\" y=\"65\" width=\"10\" height=\"10\" rx=\"0\" /><circle class=\"l\" cx=\"48.66666666666667\" cy=\"45\" r=\"11\" /><line class=\"l\" x1=\"41.66666666666667\" y1=\"38\" x2=\"55.66666666666667\" y2=\"52\"/><line class=\"l\" x1=\"41.66666666666667\" y1=\"52\" x2=\"55.66666666666667\" y2=\"38\"/><text class=\"c s\" x=\"94.66666666666667\" y=\"12\">gap</text></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Cell, lamp and two clips</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">in series, with a gap</text></g><g transform=\"translate(205.33333333333334,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><path class=\"l\" d=\"M48.66666666666667 20H140.66666666666669V70H48.66666666666667V20\" /><rect class=\"fl\" x=\"80.66666666666667\" y=\"15\" width=\"28\" height=\"10\" rx=\"0\" /><rect class=\"fl\" x=\"89.66666666666667\" y=\"65\" width=\"10\" height=\"10\" rx=\"0\" /><circle class=\"l\" cx=\"48.66666666666667\" cy=\"45\" r=\"11\" /><line class=\"l\" x1=\"41.66666666666667\" y1=\"38\" x2=\"55.66666666666667\" y2=\"52\"/><line class=\"l\" x1=\"41.66666666666667\" y1=\"52\" x2=\"55.66666666666667\" y2=\"38\"/><line class=\"q th\" x1=\"63.7\" y1=\"45\" x2=\"69.7\" y2=\"45\"/><line class=\"q th\" x1=\"59.3\" y1=\"55.6\" x2=\"63.5\" y2=\"59.8\"/><line class=\"q th\" x1=\"48.7\" y1=\"60\" x2=\"48.7\" y2=\"66\"/><line class=\"q th\" x1=\"38.1\" y1=\"55.6\" x2=\"33.8\" y2=\"59.8\"/><line class=\"q th\" x1=\"33.7\" y1=\"45\" x2=\"27.7\" y2=\"45\"/><line class=\"q th\" x1=\"38.1\" y1=\"34.4\" x2=\"33.8\" y2=\"30.2\"/><line class=\"q th\" x1=\"48.7\" y1=\"30\" x2=\"48.7\" y2=\"24\"/><line class=\"q th\" x1=\"59.3\" y1=\"34.4\" x2=\"63.5\" y2=\"30.2\"/></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Test material in the gap:</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">lamp lights: conductor</text></g><g transform=\"translate(402.6666666666667,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"189.33333333333334\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><path class=\"l\" d=\"M48.66666666666667 20H140.66666666666669V70H48.66666666666667V20\" /><rect class=\"fx\" x=\"80.66666666666667\" y=\"15\" width=\"28\" height=\"10\" rx=\"0\" style=\"opacity:.5\"/><rect class=\"fl\" x=\"89.66666666666667\" y=\"65\" width=\"10\" height=\"10\" rx=\"0\" /><circle class=\"l\" cx=\"48.66666666666667\" cy=\"45\" r=\"11\" /><line class=\"l\" x1=\"41.66666666666667\" y1=\"38\" x2=\"55.66666666666667\" y2=\"52\"/><line class=\"l\" x1=\"41.66666666666667\" y1=\"52\" x2=\"55.66666666666667\" y2=\"38\"/></g><text class=\"c s\" x=\"94.66666666666667\" y=\"124\">Lamp stays off:</text><text class=\"c s\" x=\"94.66666666666667\" y=\"136\">insulator</text></g></svg>"}]},{"num":"4.2.2","title":"Electric current","blocks":[{"id":"C2","lv":"C","name":"Describe the use of ammeters (analogue and digital) with different ranges","bullets":[{"t":"Using an ammeter:","sub":["Connect an ammeter in series. It measures current in A or mA.","Choose a range just above the expected current for best precision.","Digital meters: easier to read, no parallax error, higher resolution. Read the unit prefix carefully: 290 mA = 0.290 A."]},"A current of 11.5 A flows through a heater. Current is the charge passing a point per unit time."]}]},{"num":"4.2.3","title":"Electromotive force and potential difference","blocks":[{"id":"C5","lv":"C","name":"Describe the use of voltmeters (analogue and digital) with different ranges","bullets":["Connect a voltmeter in parallel with the component.","§ In a circuit drawing: ammeter in series with the lamps, voltmeter in parallel across them. Learn the symbols: a circle with A, a circle with V."]}]},{"num":"4.2.4","title":"Resistance","blocks":[{"id":"C2","lv":"C","name":"Describe an experiment to determine resistance using a voltmeter and an ammeter and do the appropriate calculations","bullets":[{"t":"Method:","ol":true,"sub":["Connect the resistor in series with an ammeter, a power supply, a switch and a variable resistor.","Connect a voltmeter in parallel with the resistor.","Close the switch, read V and I, then open the switch.","Change the variable resistor and repeat for several readings.","Calculate R = V ÷ I for each, then take the mean, or plot V against I and use the gradient."]},{"t":"Precautions:","sub":["Open the switch after each reading to stop the resistors and wires heating up, and to stop the battery discharging.","Give answers to 2 significant figures. Round, do not cut off: 7.66 becomes 7.7, not 7.6."]},"Planning, electrodes in a liquid: measure the distance between the electrodes, and record the current at each distance (at least five distances). Keep the p.d. constant. Plot current against distance, or compare current with distance in a table.","§ Students may not obtain the same readings because it is difficult to position the crocodile clip accurately, the connection made by the crocodile clip is inconsistent, or the resistance wire is not uniform."],"fig":"<svg viewBox=\"0 0 600 196\" width=\"600\" role=\"img\" aria-label=\"Resistance experiment\"><text class=\"s ac\" x=\"8\" y=\"13\">Resistance with a voltmeter and an ammeter</text><g transform=\"translate(8,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">1</text><g transform=\"translate(0,26)\"><g transform=\"translate(0,8)\"><path class=\"l\" d=\"M18 70V46\" /><path class=\"l\" d=\"M18 36V10H56\" /><path class=\"l\" d=\"M84 10H122V30\" /><path class=\"l\" d=\"M122 50V70\" /><path class=\"l\" d=\"M18 70H58\" /><path class=\"l\" d=\"M84 70H122\" /><rect class=\"l\" x=\"56\" y=\"4\" width=\"28\" height=\"12\" rx=\"0\" /><line class=\"l\" x1=\"12\" y1=\"36\" x2=\"24\" y2=\"36\"/><line class=\"l th\" x1=\"15\" y1=\"46\" x2=\"21\" y2=\"46\"/><circle class=\"l\" cx=\"122\" cy=\"40\" r=\"10\" /><text class=\"c s\" x=\"122\" y=\"44\">A</text><line class=\"l\" x1=\"58\" y1=\"70\" x2=\"80\" y2=\"60\"/><circle class=\"fx\" cx=\"58\" cy=\"70\" r=\"1.8\" /><circle class=\"fx\" cx=\"84\" cy=\"70\" r=\"1.8\" /></g></g><text class=\"c sm\" x=\"70\" y=\"124\">Series circuit: power supply,</text><text class=\"c sm\" x=\"70\" y=\"136\">switch, ammeter, resistor</text></g><g transform=\"translate(156,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">2</text><g transform=\"translate(0,26)\"><g transform=\"translate(0,8)\"><path class=\"l\" d=\"M18 70V46\" /><path class=\"l\" d=\"M18 36V10H56\" /><path class=\"l\" d=\"M84 10H122V30\" /><path class=\"l\" d=\"M122 50V70\" /><path class=\"l\" d=\"M18 70H58\" /><path class=\"l\" d=\"M84 70H122\" /><rect class=\"l\" x=\"56\" y=\"4\" width=\"28\" height=\"12\" rx=\"0\" /><line class=\"l\" x1=\"12\" y1=\"36\" x2=\"24\" y2=\"36\"/><line class=\"l th\" x1=\"15\" y1=\"46\" x2=\"21\" y2=\"46\"/><circle class=\"l\" cx=\"122\" cy=\"40\" r=\"10\" /><text class=\"c s\" x=\"122\" y=\"44\">A</text><line class=\"l\" x1=\"58\" y1=\"70\" x2=\"80\" y2=\"60\"/><circle class=\"fx\" cx=\"58\" cy=\"70\" r=\"1.8\" /><circle class=\"fx\" cx=\"84\" cy=\"70\" r=\"1.8\" /><path class=\"l\" d=\"M50 10V34H61\" /><path class=\"l\" d=\"M90 10V34H79\" /><circle class=\"l\" cx=\"70\" cy=\"34\" r=\"9\" /><text class=\"c s\" x=\"70\" y=\"38\">V</text><circle class=\"fx\" cx=\"50\" cy=\"10\" r=\"1.8\" /><circle class=\"fx\" cx=\"90\" cy=\"10\" r=\"1.8\" /></g></g><text class=\"c sm\" x=\"70\" y=\"124\">Voltmeter in parallel</text><text class=\"c sm\" x=\"70\" y=\"136\">across the resistor</text></g><g transform=\"translate(304,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">3</text><g transform=\"translate(0,26)\"><circle class=\"l\" cx=\"44\" cy=\"40\" r=\"18\" /><text class=\"c s\" x=\"44\" y=\"44\">V</text><circle class=\"l\" cx=\"96\" cy=\"40\" r=\"18\" /><text class=\"c s\" x=\"96\" y=\"44\">A</text><text class=\"c s\" x=\"44\" y=\"72\">2.4 V</text><text class=\"c s\" x=\"96\" y=\"72\">0.30 A</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Close the switch. Read V</text><text class=\"c sm\" x=\"70\" y=\"136\">and I. Open the switch</text></g><g transform=\"translate(452,22)\"><rect class=\"l\" x=\"0\" y=\"0\" width=\"140\" height=\"156\" rx=\"12\" style=\"opacity:.4\"/><circle class=\"fa\" cx=\"15\" cy=\"15\" r=\"10\" /><text class=\"c b\" x=\"15\" y=\"19\">4</text><g transform=\"translate(0,26)\"><line class=\"l \" x1=\"36\" y1=\"80\" x2=\"110\" y2=\"80\" marker-end=\"url(#ah)\"/><line class=\"l \" x1=\"36\" y1=\"80\" x2=\"36\" y2=\"6\" marker-end=\"url(#ah)\"/><path class=\"a th\" d=\"M36 80L106 16\" /><circle class=\"fx\" cx=\"57\" cy=\"62\" r=\"2.5\" /><circle class=\"fx\" cx=\"78\" cy=\"44\" r=\"2.5\" /><circle class=\"fx\" cx=\"99\" cy=\"26\" r=\"2.5\" /><text class=\"r s\" x=\"110\" y=\"72\">I</text><text class=\"s\" x=\"40\" y=\"12\">V</text></g><text class=\"c sm\" x=\"70\" y=\"124\">Change the variable resistor.</text><text class=\"c sm\" x=\"70\" y=\"136\">R = V ÷ I, or gradient</text></g></svg>","qs":[{"sess":"m23","at":"4.2.4","pt":"C2","src":"m23 · Paper 62 · Q3(b)(ii)","q":"A student investigates a resistance wire. For length l = 20.0 cm he reads V = 1.3 V and I = 0.86 A from the meters. Calculate the resistance R of the wire. Use R = V ÷ I.","m":1,"ms":["R = 1.5 (Ω)"],"ex":["Most candidates calculated the resistance correctly, with the number of significant figures matching other values in the column. However, some candidates showed three significant figures rather than an incorrect value."]},{"sess":"m23","at":"4.2.4","pt":"C2","src":"m23 · Paper 62 · Q3(e)","q":"Suggest one practical reason why students carrying out this resistance wire experiment may not obtain the same readings as in the table. Assume that the procedure has been done carefully.","m":1,"ms":["any one inherent source of inaccuracy, e.g. difficult to position crocodile clip accurately / inconsistent connection with crocodile clip / resistance wire not uniform"],"ex":["Only the strongest candidates answered correctly here. Most incorrect responses showed poor practice, such as not reading the meters accurately or attaching the crocodile clip to the wrong length, ignoring the instruction in the question to “assume that the procedure has been done carefully”. Stronger candidates indicated that the point of contact between a wire and a crocodile clip is unpredictable and that it is very difficult to judge the length of resistance wire being tested because of this."]}]}]}]}};
Object.assign(SLIDES,TIPS.slides);
TIPS.ch.forEach(c=>CHAPTERS.push(c));
window.NOTES={SLIDES:SLIDES,CHAPTERS:CHAPTERS,FIGS:FIGS};
})();
