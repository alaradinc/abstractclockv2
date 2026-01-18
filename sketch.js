// Random Petal Bloom Clock
// Hour: which petal is the "hero petal" (highlighted)
// Minute: petal fill level (0-59)
// Second: tiny "pollen dot" orbiting smoothly at 60 seconds per rotation

let prevMinute = -1; // Track previous minute to log only on change

function setup() {
    createCanvas(800, 800);
    angleMode(RADIANS);
}

function draw() {
    background(240, 245, 250); // Light background
    
    // Get time values - use local time
    let h = hour() % 12; // 0-11 (0=noon/midnight, 1-11=1pm-11pm or 1am-11am)
    let m = minute();    // 0-59
    let s = second();    // 0-59
    
    // Print minute value to console when it changes (assignment requirement)
    if (m !== prevMinute) {
        console.log("Minute:", m);
        prevMinute = m;
    }
    
    // Center of canvas
    let centerX = width / 2;
    let centerY = height / 2;
    
    // Petal dimensions - fixed length
    let petalLength = 240; // Fixed petal length
    let petalWidth = 40; // Narrower petals for spacing
    
    // Minute fill level (0-1) - how much of the petal is filled
    // At 4:30, minute 30 -> 30/60 = 50% filled
    let minuteFillLevel = m / 60.0;
    
    // Draw 12 petals evenly spaced
    for (let i = 0; i < 12; i++) {
        push();
        translate(centerX, centerY);
        
        // Angle: TWO_PI*i/12 - HALF_PI (to start at top)
        let angle = (TWO_PI * i / 12) - HALF_PI;
        rotate(angle);
        
        // Determine if this is the hero petal (hour) - directly linked to local hour
        // Petal 3 (at index 3) becomes petal 0, so numbering shifts: petalNumber = (i - 3 + 12) % 12
        // At hour h, the petal at index h (h o'clock position) should be colored
        // But with shifted numbering: index 3 = petal 0, index 4 = petal 1, ..., index 2 = petal 11
        // At 4 o'clock, petal at index 4 is petal 1, but user wants petal 4 colored
        // So at hour h, we want petal h to be colored, which is at index (h + 3) % 12
        let petalNumber = (i - 3 + 12) % 12; // Petal 0 is at index 3, petal 1 at index 4, etc.
        let hourPetalIndex = (h + 3) % 12; // At hour h, petal h is at this index
        let isHeroPetal = (i === hourPetalIndex); // Petal at hour position is colored/shaded
        
        // Stable petal width - no randomness
        let w = petalWidth;
        let L = petalLength;
        
        // Scale hero petal
        if (isHeroPetal) {
            scale(1.15);
        }
        
        // Calculate filled petal length based on minutes
        let filledLength = L * minuteFillLevel;
        
        // Draw outline of full petal first (always visible)
        noFill();
        if (isHeroPetal) {
            stroke(40, 70, 100, 200);
            strokeWeight(2.5);
        } else {
            stroke(150, 150, 150, 180);
            strokeWeight(1.5);
        }
        
        beginShape();
        curveVertex(0, 0);
        curveVertex(0, 0);
        curveVertex(-w * 0.25, -L * 0.25);
        curveVertex(-w, -L * 0.55);
        curveVertex(-w * 0.35, -L * 0.85);
        curveVertex(0, -L);
        curveVertex(w * 0.35, -L * 0.85);
        curveVertex(w, -L * 0.55);
        curveVertex(w * 0.25, -L * 0.25);
        curveVertex(0, 0);
        curveVertex(0, 0);
        endShape(CLOSE);
        
        // Draw filled portion of petal (fills from center outward based on minutes)
        // The hour petal must be colored/filled, representing local minutes / 60
        if (isHeroPetal && minuteFillLevel > 0) {
            // Hour petal gets filled/colored based on minutes / 60
            fill(60, 90, 120, 255);
            noStroke();
            
            // Draw petal shape up to filledLength - scales proportionally from base to tip
            beginShape();
            curveVertex(0, 0);
            curveVertex(0, 0);
            // Scale all y-coordinates by minuteFillLevel to show fill progression
            curveVertex(-w * 0.25, -filledLength * 0.25);
            curveVertex(-w, -filledLength * 0.55);
            curveVertex(-w * 0.35, -filledLength * 0.85);
            curveVertex(0, -filledLength); // Tip of filled portion
            curveVertex(w * 0.35, -filledLength * 0.85);
            curveVertex(w, -filledLength * 0.55);
            curveVertex(w * 0.25, -filledLength * 0.25);
            curveVertex(0, 0);
            curveVertex(0, 0);
            endShape(CLOSE);
        }
        
        pop();
    }
    
    // Draw center circle
    push();
    translate(centerX, centerY);
    fill(200, 180, 140, 200);
    noStroke();
    circle(0, 0, 12);
    pop();
    
    // Draw spinning circle (seconds) - orbiting dot
    push();
    translate(centerX, centerY);
    
    // Calculate smooth angle based on seconds: one full rotation per 60 seconds
    // Use continuous time for smooth motion (60 seconds = one full rotation)
    let continuousSeconds = (millis() / 1000.0) % 60;
    let secondsAngle = map(continuousSeconds, 0, 60, 0, TWO_PI) - HALF_PI;
    let circleRadius = petalLength + 35;
    
    rotate(secondsAngle);
    
    // Draw spinning circle/dot
    fill(220, 160, 80, 240);
    noStroke();
    circle(circleRadius, 0, 12);
    
    // Subtle glow
    fill(220, 160, 80, 80);
    circle(circleRadius, 0, 18);
    
    pop();
    
    // Draw faint outer ring as reference
    push();
    translate(centerX, centerY);
    noFill();
    stroke(200, 200, 200, 60);
    strokeWeight(1);
    circle(0, 0, (petalLength + 35) * 2);
    pop();
}
