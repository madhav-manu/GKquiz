// Question bank: the quiz randomly picks from this pool for every new attempt.
const questions = [
  {
    question: "What is the capital city of France?",
    options: ["Madrid", "Paris", "Berlin", "Rome"],
    answer: "Paris",
    explanation: "Paris is the capital city and political center of France."
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars",
    explanation: "Mars appears reddish because iron oxide dust covers much of its surface."
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["O2", "CO2", "H2O", "NaCl"],
    answer: "H2O",
    explanation: "A water molecule contains two hydrogen atoms and one oxygen atom."
  },
  {
    question: "Who wrote the play Romeo and Juliet?",
    options: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Mark Twain"],
    answer: "William Shakespeare",
    explanation: "William Shakespeare wrote Romeo and Juliet in the late 16th century."
  },
  {
    question: "Which continent is the Sahara Desert located in?",
    options: ["Asia", "Africa", "Australia", "South America"],
    answer: "Africa",
    explanation: "The Sahara Desert stretches across northern Africa."
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean",
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
  },
  {
    question: "Which gas do plants absorb from the atmosphere during photosynthesis?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    answer: "Carbon dioxide",
    explanation: "Plants use carbon dioxide, water, and light energy to make glucose."
  },
  {
    question: "How many degrees are in a right angle?",
    options: ["45", "60", "90", "180"],
    answer: "90",
    explanation: "A right angle measures exactly 90 degrees."
  },
  {
    question: "Which country hosted the 2016 Summer Olympics?",
    options: ["China", "Brazil", "Japan", "United Kingdom"],
    answer: "Brazil",
    explanation: "The 2016 Summer Olympics were held in Rio de Janeiro, Brazil."
  },
  {
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Utility", "Central Program User", "Control Power Unit"],
    answer: "Central Processing Unit",
    explanation: "The CPU is the main processor that executes instructions in a computer."
  },
  {
    question: "Who was the first person to walk on the Moon?",
    options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"],
    answer: "Neil Armstrong",
    explanation: "Neil Armstrong stepped onto the Moon during the Apollo 11 mission in 1969."
  },
  {
    question: "Which is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    answer: "2",
    explanation: "Two is the smallest prime number and the only even prime number."
  },
  {
    question: "What is the currency of Japan?",
    options: ["Yuan", "Won", "Yen", "Ringgit"],
    answer: "Yen",
    explanation: "The yen is the official currency of Japan."
  },
  {
    question: "Which organ pumps blood through the human body?",
    options: ["Lungs", "Heart", "Liver", "Kidneys"],
    answer: "Heart",
    explanation: "The heart is a muscular organ that pumps blood through the circulatory system."
  },
  {
    question: "Which mountain is the tallest above sea level?",
    options: ["K2", "Mount Everest", "Kangchenjunga", "Denali"],
    answer: "Mount Everest",
    explanation: "Mount Everest is the highest mountain above sea level at about 8,849 meters."
  },
  {
    question: "In which year did World War II end?",
    options: ["1939", "1942", "1945", "1950"],
    answer: "1945",
    explanation: "World War II ended in 1945 after the surrender of Germany and Japan."
  },
  {
    question: "Which programming language is mainly used to add interactivity to web pages?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: "JavaScript",
    explanation: "JavaScript runs in browsers and powers dynamic web page behavior."
  },
  {
    question: "How many players are on the field for one soccer team during regular play?",
    options: ["9", "10", "11", "12"],
    answer: "11",
    explanation: "A soccer team fields 11 players, including the goalkeeper."
  },
  {
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Granite"],
    answer: "Diamond",
    explanation: "Diamond is the hardest naturally occurring substance known."
  },
  {
    question: "Which river is often considered the longest in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    answer: "Nile",
    explanation: "The Nile is traditionally listed as the world's longest river."
  },
  {
    question: "Which scientist developed the theory of relativity?",
    options: ["Isaac Newton", "Albert Einstein", "Marie Curie", "Galileo Galilei"],
    answer: "Albert Einstein",
    explanation: "Albert Einstein published the special and general theories of relativity."
  },
  {
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    answer: "12",
    explanation: "Twelve multiplied by twelve equals 144."
  },
  {
    question: "Which country is famous for inventing paper?",
    options: ["Egypt", "China", "Greece", "India"],
    answer: "China",
    explanation: "Paper-making was developed in ancient China during the Han dynasty."
  },
  {
    question: "What is the main language used to structure web page content?",
    options: ["HTML", "Python", "Java", "C++"],
    answer: "HTML",
    explanation: "HTML provides the semantic structure and content of web pages."
  },
  {
    question: "Which planet has the most prominent ring system?",
    options: ["Earth", "Saturn", "Neptune", "Mars"],
    answer: "Saturn",
    explanation: "Saturn is famous for its large, bright ring system."
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["African elephant", "Blue whale", "Giraffe", "Hippopotamus"],
    answer: "Blue whale",
    explanation: "The blue whale is the largest mammal and the largest known animal."
  },
  {
    question: "Which sport uses the terms love, deuce, and ace?",
    options: ["Cricket", "Tennis", "Basketball", "Golf"],
    answer: "Tennis",
    explanation: "Love, deuce, and ace are common scoring and play terms in tennis."
  },
  {
    question: "What is the boiling point of water at sea level?",
    options: ["50 deg C", "75 deg C", "100 deg C", "125 deg C"],
    answer: "100 deg C",
    explanation: "At standard sea-level pressure, water boils at 100 degrees Celsius."
  },
  {
    question: "Which organization is known for international public health work?",
    options: ["WHO", "WTO", "NASA", "FIFA"],
    answer: "WHO",
    explanation: "The World Health Organization coordinates global public health efforts."
  },
  {
    question: "Which device stores data permanently in a computer?",
    options: ["RAM", "Hard drive", "Monitor", "Keyboard"],
    answer: "Hard drive",
    explanation: "A hard drive or SSD stores files even when the computer is turned off."
  },
  {
    question: "Which city is home to the Statue of Liberty?",
    options: ["Boston", "New York City", "Washington, D.C.", "Philadelphia"],
    answer: "New York City",
    explanation: "The Statue of Liberty stands on Liberty Island in New York Harbor."
  },
  {
    question: "What is the value of pi rounded to two decimal places?",
    options: ["2.14", "3.14", "3.41", "4.13"],
    answer: "3.14",
    explanation: "Pi begins 3.14159, so rounded to two decimal places it is 3.14."
  },
  {
    question: "Which layer of Earth is at the center?",
    options: ["Crust", "Mantle", "Core", "Lithosphere"],
    answer: "Core",
    explanation: "Earth's core is the hot, dense center beneath the mantle."
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["Thailand", "Japan", "South Korea", "Vietnam"],
    answer: "Japan",
    explanation: "Japan is commonly called the Land of the Rising Sun."
  },
  {
    question: "Which instrument is used to measure temperature?",
    options: ["Barometer", "Thermometer", "Hygrometer", "Compass"],
    answer: "Thermometer",
    explanation: "A thermometer measures temperature."
  },
  {
    question: "What is the capital city of India?",
    options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    answer: "New Delhi",
    explanation: "New Delhi is the capital city of India."
  }
];

questions.push(...[
  ["Which is the largest country by land area?", ["Canada", "China", "Russia", "United States"], "Russia", "Russia covers the largest land area of any country."],
  ["Which country has the city of Sydney?", ["New Zealand", "Australia", "Canada", "South Africa"], "Australia", "Sydney is a major city in Australia."],
  ["Which line divides Earth into Northern and Southern Hemispheres?", ["Prime Meridian", "Equator", "Tropic of Cancer", "Arctic Circle"], "Equator", "The Equator circles Earth at zero degrees latitude."],
  ["What is the capital of Canada?", ["Toronto", "Vancouver", "Ottawa", "Montreal"], "Ottawa", "Ottawa is the capital city of Canada."],
  ["Which continent has the most countries?", ["Europe", "Africa", "Asia", "South America"], "Africa", "Africa has more recognized countries than any other continent."],
  ["Which country is shaped like a boot?", ["Spain", "Italy", "Portugal", "Greece"], "Italy", "Italy is often described as boot-shaped on a map."],
  ["What is the capital of Egypt?", ["Cairo", "Alexandria", "Luxor", "Giza"], "Cairo", "Cairo is the capital and largest city of Egypt."],
  ["Which ocean lies on the east coast of the United States?", ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], "Atlantic Ocean", "The Atlantic Ocean borders the eastern United States."],
  ["Which country is home to Machu Picchu?", ["Peru", "Chile", "Mexico", "Brazil"], "Peru", "Machu Picchu is an ancient Inca site in Peru."],
  ["Which city is the capital of Spain?", ["Barcelona", "Madrid", "Seville", "Valencia"], "Madrid", "Madrid is the capital city of Spain."],
  ["Which country has the Great Barrier Reef?", ["Australia", "Indonesia", "Philippines", "Mexico"], "Australia", "The Great Barrier Reef is off the coast of Queensland, Australia."],
  ["What is the capital of Germany?", ["Munich", "Berlin", "Hamburg", "Frankfurt"], "Berlin", "Berlin is the capital city of Germany."],
  ["Which desert is the largest hot desert?", ["Gobi", "Sahara", "Kalahari", "Mojave"], "Sahara", "The Sahara is the largest hot desert on Earth."],
  ["Which country has the most population?", ["India", "China", "United States", "Indonesia"], "India", "India is the world's most populous country."],
  ["Which sea separates Europe and Africa?", ["Red Sea", "Mediterranean Sea", "Black Sea", "Baltic Sea"], "Mediterranean Sea", "The Mediterranean Sea lies between southern Europe and northern Africa."],
  ["Which country is Mount Fuji located in?", ["China", "Japan", "Nepal", "South Korea"], "Japan", "Mount Fuji is a famous volcano in Japan."],
  ["Which is the longest wall in the world?", ["Berlin Wall", "Great Wall of China", "Hadrian's Wall", "Western Wall"], "Great Wall of China", "The Great Wall of China is the world's longest wall system."],
  ["What is the capital of Brazil?", ["Rio de Janeiro", "Sao Paulo", "Brasilia", "Salvador"], "Brasilia", "Brasilia is the planned capital city of Brazil."],
  ["Which island country lies south of India?", ["Sri Lanka", "Maldives", "Madagascar", "Seychelles"], "Sri Lanka", "Sri Lanka is an island country south of India."],
  ["Which is the smallest continent?", ["Europe", "Australia", "Antarctica", "South America"], "Australia", "Australia is the smallest continent by land area."],
  ["Which country is famous for tulips and windmills?", ["Belgium", "Netherlands", "Denmark", "Sweden"], "Netherlands", "The Netherlands is well known for tulips and windmills."],
  ["Which U.S. state is known as the Sunshine State?", ["California", "Florida", "Texas", "Arizona"], "Florida", "Florida is nicknamed the Sunshine State."],
  ["What is the capital of South Korea?", ["Busan", "Seoul", "Incheon", "Daegu"], "Seoul", "Seoul is the capital city of South Korea."],
  ["Which country has pyramids at Giza?", ["Morocco", "Egypt", "Sudan", "Jordan"], "Egypt", "The pyramids at Giza are in Egypt."],
  ["Which river flows through London?", ["Seine", "Thames", "Danube", "Rhine"], "Thames", "The River Thames flows through London."],
  ["Which is the largest internal organ in the human body?", ["Heart", "Liver", "Brain", "Lung"], "Liver", "The liver is the largest internal organ."],
  ["How many bones are in the adult human body?", ["106", "206", "306", "406"], "206", "Most adults have 206 bones."],
  ["Which blood cells help fight infection?", ["Red blood cells", "White blood cells", "Platelets", "Plasma"], "White blood cells", "White blood cells are part of the immune system."],
  ["What is the basic unit of life?", ["Atom", "Cell", "Tissue", "Organ"], "Cell", "Cells are the smallest units that carry out life processes."],
  ["Which vitamin is produced when skin is exposed to sunlight?", ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], "Vitamin D", "Sunlight helps the body produce vitamin D."],
  ["Which part of the eye controls how much light enters?", ["Retina", "Iris", "Cornea", "Lens"], "Iris", "The iris changes pupil size to control light entry."],
  ["Which system includes the brain and spinal cord?", ["Digestive system", "Nervous system", "Respiratory system", "Skeletal system"], "Nervous system", "The central nervous system includes the brain and spinal cord."],
  ["What do bees collect from flowers to make honey?", ["Sap", "Nectar", "Pollen only", "Water only"], "Nectar", "Bees collect nectar and turn it into honey."],
  ["Which gas do humans need to breathe?", ["Oxygen", "Helium", "Carbon dioxide", "Methane"], "Oxygen", "Human cells need oxygen for respiration."],
  ["Which organ is mainly responsible for breathing?", ["Heart", "Lungs", "Stomach", "Pancreas"], "Lungs", "The lungs exchange oxygen and carbon dioxide."],
  ["What is the center of an atom called?", ["Electron", "Nucleus", "Molecule", "Ion"], "Nucleus", "The nucleus contains protons and neutrons."],
  ["Which force pulls objects toward Earth?", ["Magnetism", "Gravity", "Friction", "Electricity"], "Gravity", "Gravity attracts objects with mass toward each other."],
  ["What is frozen water called?", ["Steam", "Ice", "Mist", "Dew"], "Ice", "Water becomes ice when it freezes."],
  ["Which metal is liquid at room temperature?", ["Iron", "Mercury", "Aluminum", "Copper"], "Mercury", "Mercury is a metal that is liquid at room temperature."],
  ["What is the process of a liquid becoming gas called?", ["Freezing", "Condensation", "Evaporation", "Melting"], "Evaporation", "Evaporation changes liquid into gas at the surface."],
  ["Which planet is closest to the Sun?", ["Venus", "Mercury", "Earth", "Mars"], "Mercury", "Mercury orbits closest to the Sun."],
  ["What is the largest planet in our solar system?", ["Earth", "Saturn", "Jupiter", "Neptune"], "Jupiter", "Jupiter is the largest planet in the solar system."],
  ["What galaxy do we live in?", ["Andromeda", "Milky Way", "Sombrero", "Whirlpool"], "Milky Way", "Our solar system is located in the Milky Way galaxy."],
  ["What causes day and night on Earth?", ["Earth's rotation", "Earth's revolution", "The Moon", "Cloud movement"], "Earth's rotation", "Earth rotates once about every 24 hours, causing day and night."],
  ["What is a star mainly made of?", ["Rock", "Hydrogen and helium", "Ice", "Iron only"], "Hydrogen and helium", "Stars are mostly hot hydrogen and helium gas."],
  ["Which moon is Earth's natural satellite?", ["Titan", "Europa", "The Moon", "Phobos"], "The Moon", "Earth has one natural satellite called the Moon."],
  ["Which planet is famous for its Great Red Spot?", ["Mars", "Jupiter", "Saturn", "Uranus"], "Jupiter", "The Great Red Spot is a giant storm on Jupiter."],
  ["What do astronauts wear in space?", ["Diving suit", "Spacesuit", "Lab coat", "Flight jacket"], "Spacesuit", "Spacesuits protect astronauts from space conditions."],
  ["What is the Sun?", ["A planet", "A star", "A moon", "An asteroid"], "A star", "The Sun is the star at the center of our solar system."],
  ["Which space telescope launched in 1990?", ["Hubble Space Telescope", "James Webb Telescope", "Kepler Telescope", "Spitzer Telescope"], "Hubble Space Telescope", "The Hubble Space Telescope was launched in 1990."],
  ["Which number system do computers mainly use?", ["Decimal", "Binary", "Roman", "Hex only"], "Binary", "Computers represent data using binary digits, 0 and 1."],
  ["What does URL stand for?", ["Uniform Resource Locator", "Universal Record Link", "User Route List", "United Resource Line"], "Uniform Resource Locator", "A URL is the address used to locate a resource on the web."],
  ["Which company created the Windows operating system?", ["Apple", "Microsoft", "Google", "IBM"], "Microsoft", "Microsoft created and develops Windows."],
  ["What does Wi-Fi commonly provide?", ["Wireless network access", "Printed documents", "Battery power", "Screen brightness"], "Wireless network access", "Wi-Fi allows devices to connect wirelessly to a network."],
  ["Which device is used to input text into a computer?", ["Monitor", "Keyboard", "Speaker", "Printer"], "Keyboard", "A keyboard is used to type text and commands."],
  ["What does RAM stand for?", ["Random Access Memory", "Read Any Module", "Rapid Action Mode", "Remote Access Machine"], "Random Access Memory", "RAM temporarily stores data a computer is actively using."],
  ["Which file extension is commonly used for JavaScript files?", [".html", ".css", ".js", ".jpg"], ".js", "JavaScript files usually use the .js extension."],
  ["What does HTTP stand for?", ["HyperText Transfer Protocol", "High Text Transfer Program", "Home Tool Transfer Process", "Hyperlink Text Type Protocol"], "HyperText Transfer Protocol", "HTTP is the protocol used to transfer web pages."],
  ["Which technology styles web pages?", ["HTML", "CSS", "SQL", "JSON"], "CSS", "CSS controls colors, layout, fonts, and visual presentation."],
  ["What is a browser used for?", ["Viewing websites", "Charging phones", "Printing money", "Scanning viruses only"], "Viewing websites", "A browser displays and interacts with web pages."],
  ["Which company developed the iPhone?", ["Samsung", "Apple", "Nokia", "Sony"], "Apple", "Apple developed and released the iPhone."],
  ["What is cloud storage used for?", ["Storing files online", "Cooling computers", "Making electricity", "Measuring rainfall"], "Storing files online", "Cloud storage saves data on remote servers accessible through the internet."],
  ["What is an algorithm?", ["A step-by-step procedure", "A computer screen", "A type of battery", "A web color"], "A step-by-step procedure", "An algorithm is a set of steps for solving a problem."],
  ["What does AI stand for?", ["Artificial Intelligence", "Automatic Internet", "Advanced Input", "Applied Interface"], "Artificial Intelligence", "AI refers to computer systems that perform tasks associated with intelligence."],
  ["Which database language is widely used to query data?", ["HTML", "SQL", "CSS", "XML"], "SQL", "SQL is used to store, query, and manage relational database data."],
  ["What does GPS stand for?", ["Global Positioning System", "General Phone Service", "Graphic Processing Signal", "Global Power Source"], "Global Positioning System", "GPS uses satellites to determine location."],
  ["Which part of a computer displays visual output?", ["Keyboard", "Monitor", "Mouse", "Router"], "Monitor", "A monitor shows visual output from the computer."],
  ["What is phishing?", ["A cyber scam", "A sports rule", "A math formula", "A web browser"], "A cyber scam", "Phishing tricks people into revealing sensitive information."],
  ["Which key is often used to refresh a web page?", ["F1", "F5", "F9", "F12"], "F5", "F5 commonly refreshes a page in many browsers."],
  ["What does PDF stand for?", ["Portable Document Format", "Public Data File", "Printed Document Folder", "Personal Digital Font"], "Portable Document Format", "PDF is a file format for preserving document layout."],
  ["Who was the first President of the United States?", ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], "George Washington", "George Washington served as the first U.S. President."],
  ["Which ancient civilization built the pyramids at Giza?", ["Romans", "Egyptians", "Greeks", "Mayans"], "Egyptians", "Ancient Egyptians built the pyramids at Giza."],
  ["Which war was fought between the North and South in the United States?", ["World War I", "Civil War", "Revolutionary War", "War of 1812"], "Civil War", "The U.S. Civil War was fought between Union and Confederate states."],
  ["Who discovered penicillin?", ["Alexander Fleming", "Louis Pasteur", "Marie Curie", "Gregor Mendel"], "Alexander Fleming", "Alexander Fleming discovered penicillin in 1928."],
  ["Which empire was ruled by Julius Caesar?", ["Roman Empire", "Ottoman Empire", "Mongol Empire", "British Empire"], "Roman Empire", "Julius Caesar was a leader of ancient Rome."],
  ["Which ship sank in 1912 after hitting an iceberg?", ["Lusitania", "Titanic", "Mayflower", "Endeavour"], "Titanic", "The RMS Titanic sank in the North Atlantic in 1912."],
  ["Who was known as the Maid of Orleans?", ["Cleopatra", "Joan of Arc", "Queen Victoria", "Florence Nightingale"], "Joan of Arc", "Joan of Arc is a French national heroine known as the Maid of Orleans."],
  ["Which wall fell in 1989?", ["Great Wall", "Berlin Wall", "Hadrian's Wall", "Western Wall"], "Berlin Wall", "The Berlin Wall fell in 1989, symbolizing the end of Cold War division in Germany."],
  ["Who led India through nonviolent resistance against British rule?", ["Mahatma Gandhi", "Jawaharlal Nehru", "Subhas Chandra Bose", "Rabindranath Tagore"], "Mahatma Gandhi", "Mahatma Gandhi promoted nonviolent resistance for Indian independence."],
  ["Which civilization used hieroglyphics?", ["Ancient Egypt", "Ancient Rome", "Vikings", "Aztecs"], "Ancient Egypt", "Hieroglyphics were a writing system used in ancient Egypt."],
  ["The Magna Carta was signed in which country?", ["France", "England", "Italy", "Spain"], "England", "The Magna Carta was sealed in England in 1215."],
  ["Who painted the Mona Lisa?", ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"], "Leonardo da Vinci", "Leonardo da Vinci painted the Mona Lisa."],
  ["Which revolution began in France in 1789?", ["Industrial Revolution", "French Revolution", "Russian Revolution", "Digital Revolution"], "French Revolution", "The French Revolution began in 1789."],
  ["Who invented the telephone?", ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"], "Alexander Graham Bell", "Alexander Graham Bell is widely credited with inventing the telephone."],
  ["Which explorer is associated with reaching the Americas in 1492?", ["Christopher Columbus", "Marco Polo", "Ferdinand Magellan", "James Cook"], "Christopher Columbus", "Christopher Columbus reached the Americas in 1492."],
  ["Which ancient city was buried by Mount Vesuvius?", ["Pompeii", "Athens", "Carthage", "Troy"], "Pompeii", "Pompeii was buried by the eruption of Mount Vesuvius in 79 CE."],
  ["Who was the British prime minister during much of World War II?", ["Winston Churchill", "Tony Blair", "Neville Chamberlain", "Margaret Thatcher"], "Winston Churchill", "Winston Churchill led Britain during much of World War II."],
  ["What was the name of the first artificial Earth satellite?", ["Apollo 11", "Sputnik 1", "Voyager 1", "Explorer 7"], "Sputnik 1", "The Soviet Union launched Sputnik 1 in 1957."],
  ["Which civilization built Chichen Itza?", ["Maya", "Roman", "Greek", "Persian"], "Maya", "Chichen Itza was a major Maya city."],
  ["Who wrote the Declaration of Independence draft?", ["George Washington", "Thomas Jefferson", "Benjamin Franklin", "John Hancock"], "Thomas Jefferson", "Thomas Jefferson was the principal author of the Declaration of Independence."],
  ["How many sides does a hexagon have?", ["5", "6", "7", "8"], "6", "A hexagon is a polygon with six sides."],
  ["What is 9 multiplied by 8?", ["64", "72", "81", "98"], "72", "Nine times eight equals 72."],
  ["What is 15 percent of 200?", ["15", "20", "30", "40"], "30", "15 percent of 200 is 0.15 times 200, which equals 30."],
  ["What is the value of 7 squared?", ["14", "21", "49", "77"], "49", "Seven squared means 7 times 7, which equals 49."],
  ["How many centimeters are in one meter?", ["10", "100", "1000", "10000"], "100", "One meter equals 100 centimeters."],
  ["What is the perimeter of a square with side length 5?", ["10", "20", "25", "30"], "20", "A square perimeter is four times the side length, so 4 times 5 equals 20."],
  ["What is the next prime number after 7?", ["8", "9", "10", "11"], "11", "Eleven is the next prime number after seven."],
  ["What is 100 divided by 4?", ["20", "25", "30", "40"], "25", "One hundred divided by four equals 25."],
  ["What is the Roman numeral for 50?", ["L", "C", "D", "X"], "L", "The Roman numeral L represents 50."],
  ["Which shape has three sides?", ["Square", "Triangle", "Pentagon", "Circle"], "Triangle", "A triangle has exactly three sides."],
  ["What is 3 cubed?", ["6", "9", "27", "81"], "27", "Three cubed means 3 times 3 times 3, which equals 27."],
  ["What is the value of 0 factorial?", ["0", "1", "2", "Undefined"], "1", "By definition, zero factorial equals 1."],
  ["Which is an even number?", ["13", "21", "34", "45"], "34", "An even number is divisible by 2, and 34 is even."],
  ["What is 2 to the power of 5?", ["10", "16", "25", "32"], "32", "Two to the fifth power equals 32."],
  ["What is the average of 4, 8, and 12?", ["6", "8", "10", "12"], "8", "The sum is 24, and 24 divided by 3 is 8."],
  ["Which angle is greater than 90 degrees but less than 180 degrees?", ["Acute angle", "Right angle", "Obtuse angle", "Straight angle"], "Obtuse angle", "An obtuse angle measures more than 90 degrees and less than 180 degrees."],
  ["What is 12 plus 15?", ["25", "27", "29", "31"], "27", "Twelve plus fifteen equals 27."],
  ["How many millimeters are in one centimeter?", ["5", "10", "50", "100"], "10", "One centimeter equals 10 millimeters."],
  ["What is the area of a rectangle with length 6 and width 4?", ["10", "20", "24", "36"], "24", "Rectangle area is length times width, so 6 times 4 equals 24."],
  ["What is the reciprocal of 2?", ["2", "1", "1/2", "0"], "1/2", "The reciprocal of a number is 1 divided by that number."],
  ["Which country won the 2018 FIFA World Cup?", ["Brazil", "Germany", "France", "Argentina"], "France", "France won the 2018 FIFA World Cup in Russia."],
  ["How many rings are on the Olympic flag?", ["4", "5", "6", "7"], "5", "The Olympic flag has five interlocking rings."],
  ["Which sport is played at Wimbledon?", ["Golf", "Tennis", "Cricket", "Rugby"], "Tennis", "Wimbledon is one of the major tennis tournaments."],
  ["In basketball, how many points is a free throw worth?", ["1", "2", "3", "4"], "1", "A successful free throw is worth one point."],
  ["Which sport uses a puck?", ["Baseball", "Ice hockey", "Tennis", "Volleyball"], "Ice hockey", "Ice hockey is played with a puck."],
  ["How many bases are on a baseball field?", ["3", "4", "5", "6"], "4", "Baseball has first, second, third, and home base."],
  ["Which country is famous for sumo wrestling?", ["China", "Japan", "Thailand", "Mongolia"], "Japan", "Sumo wrestling is a traditional sport of Japan."],
  ["What is the maximum score in a single frame of ten-pin bowling?", ["10", "20", "30", "40"], "30", "A strike followed by two more strikes gives 30 points in a frame."],
  ["Which sport has a goalkeeper and penalty kicks?", ["Soccer", "Baseball", "Tennis", "Golf"], "Soccer", "Soccer includes goalkeepers and penalty kicks."],
  ["How many players are on a basketball team on the court?", ["4", "5", "6", "7"], "5", "Each basketball team has five players on the court."],
  ["Which sport uses clubs and holes?", ["Golf", "Cricket", "Hockey", "Polo"], "Golf", "Golfers use clubs to hit balls into holes."],
  ["Which country hosted the 2020 Summer Olympics, held in 2021?", ["China", "Japan", "Brazil", "France"], "Japan", "Tokyo, Japan hosted the 2020 Summer Olympics, held in 2021."],
  ["What is a hat-trick in many sports?", ["Three achievements", "Five fouls", "A timeout", "A referee signal"], "Three achievements", "A hat-trick usually means three goals, wins, or achievements in one event."],
  ["Which sport is associated with the Ashes series?", ["Cricket", "Rugby", "Tennis", "Swimming"], "Cricket", "The Ashes is a cricket series between England and Australia."],
  ["How long is a marathon approximately?", ["21.1 km", "32.2 km", "42.2 km", "50 km"], "42.2 km", "A marathon is about 42.195 kilometers."],
  ["Which sport uses a shuttlecock?", ["Badminton", "Squash", "Table tennis", "Lacrosse"], "Badminton", "Badminton is played with a shuttlecock."],
  ["Which color card means a sending-off in soccer?", ["Blue", "Green", "Red", "White"], "Red", "A red card sends a player off the field."],
  ["How many Grand Slam tennis tournaments are there each year?", ["2", "3", "4", "5"], "4", "The four Grand Slams are Australian Open, French Open, Wimbledon, and U.S. Open."],
  ["Which sport features the Tour de France?", ["Cycling", "Running", "Skiing", "Rowing"], "Cycling", "The Tour de France is a famous cycling race."],
  ["Which surface is the French Open played on?", ["Grass", "Clay", "Hard court", "Carpet"], "Clay", "The French Open is played on clay courts."],
  ["Which animal is the national symbol of the United States?", ["Bald eagle", "Lion", "Tiger", "Kangaroo"], "Bald eagle", "The bald eagle is a national symbol of the United States."],
  ["Which language has the most native speakers?", ["English", "Mandarin Chinese", "Spanish", "Hindi"], "Mandarin Chinese", "Mandarin Chinese has the largest number of native speakers."],
  ["Which famous scientist formulated the laws of motion?", ["Isaac Newton", "Albert Einstein", "Charles Darwin", "Niels Bohr"], "Isaac Newton", "Isaac Newton formulated the three laws of motion."],
  ["What is the main ingredient in guacamole?", ["Tomato", "Avocado", "Potato", "Cucumber"], "Avocado", "Guacamole is made mainly from avocado."],
  ["Which country is famous for the Eiffel Tower?", ["Italy", "France", "Germany", "Belgium"], "France", "The Eiffel Tower is in Paris, France."],
  ["Which musical instrument has keys, pedals, and strings?", ["Violin", "Piano", "Flute", "Trumpet"], "Piano", "A piano uses keys to make hammers strike strings."],
  ["Who wrote Harry Potter?", ["J. K. Rowling", "J. R. R. Tolkien", "Suzanne Collins", "Roald Dahl"], "J. K. Rowling", "J. K. Rowling wrote the Harry Potter series."],
  ["What is the national flower of Japan?", ["Rose", "Cherry blossom", "Tulip", "Lotus"], "Cherry blossom", "Cherry blossoms are a famous symbol of Japan."],
  ["Which fruit is known for having potassium?", ["Banana", "Apple", "Grape", "Pear"], "Banana", "Bananas are well known as a source of potassium."],
  ["Which country is associated with the tango dance?", ["Argentina", "Mexico", "Spain", "Portugal"], "Argentina", "Tango originated around Argentina and Uruguay."],
  ["Which board game uses kings, queens, rooks, and bishops?", ["Checkers", "Chess", "Monopoly", "Scrabble"], "Chess", "Chess pieces include kings, queens, rooks, and bishops."],
  ["Which holiday is celebrated on December 25 by many Christians?", ["Easter", "Christmas", "Thanksgiving", "Halloween"], "Christmas", "Christmas is celebrated on December 25 by many Christians."],
  ["Which city is known as the Big Apple?", ["Chicago", "New York City", "Los Angeles", "Miami"], "New York City", "New York City is nicknamed the Big Apple."],
  ["Which famous clock tower is in London?", ["Big Ben", "Leaning Tower", "Eiffel Tower", "Space Needle"], "Big Ben", "Big Ben commonly refers to the famous clock at the Palace of Westminster."],
  ["Which metal is used for making many electric wires?", ["Copper", "Lead", "Tin", "Silver only"], "Copper", "Copper conducts electricity well and is widely used in wiring."],
  ["What color do you get by mixing blue and yellow paint?", ["Green", "Purple", "Orange", "Brown"], "Green", "Blue and yellow paint mix to make green."],
  ["Which month has 28 days in a common year?", ["January", "February", "March", "April"], "February", "February has 28 days in a common year."],
  ["Which food is traditionally used in sushi?", ["Rice", "Bread", "Pasta", "Corn"], "Rice", "Sushi is traditionally made with vinegared rice."],
  ["Which country is famous for flamenco music and dance?", ["Spain", "France", "Greece", "Austria"], "Spain", "Flamenco is strongly associated with Spain."],
  ["Which superhero is also known as the Dark Knight?", ["Superman", "Batman", "Spider-Man", "Iron Man"], "Batman", "Batman is often called the Dark Knight."],
  ["Which planet is known as Earth's twin because of similar size?", ["Venus", "Mars", "Mercury", "Neptune"], "Venus", "Venus is similar to Earth in size and mass."],
  ["Which gas makes up most of Earth's atmosphere?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"], "Nitrogen", "Nitrogen makes up about 78 percent of Earth's atmosphere."],
  ["What is the SI unit of force?", ["Joule", "Newton", "Watt", "Pascal"], "Newton", "The newton is the SI unit of force."],
  ["Which scientist is known for the theory of evolution by natural selection?", ["Charles Darwin", "Gregor Mendel", "Isaac Newton", "Louis Pasteur"], "Charles Darwin", "Charles Darwin developed the theory of evolution by natural selection."],
  ["Which part of a plant conducts photosynthesis?", ["Root", "Leaf", "Stem", "Seed"], "Leaf", "Leaves contain chlorophyll and carry out most photosynthesis."],
  ["What is the pH value of pure water?", ["3", "5", "7", "9"], "7", "Pure water is neutral with a pH of 7."],
  ["Which blood type is often called the universal donor?", ["A", "B", "AB", "O negative"], "O negative", "O negative blood can be given to many patients in emergencies."],
  ["Which organ filters blood and produces urine?", ["Liver", "Kidney", "Heart", "Spleen"], "Kidney", "Kidneys filter blood and remove waste as urine."],
  ["What is the speed of light approximately?", ["300,000 km/s", "30,000 km/s", "3,000 km/s", "300 km/s"], "300,000 km/s", "Light travels at about 300,000 kilometers per second in vacuum."],
  ["Which type of energy is stored in food?", ["Chemical energy", "Sound energy", "Nuclear energy", "Light energy"], "Chemical energy", "Food stores chemical energy in its molecules."],
  ["What is the main function of red blood cells?", ["Fight infection", "Carry oxygen", "Digest food", "Make hormones"], "Carry oxygen", "Red blood cells carry oxygen using hemoglobin."],
  ["Which particle has a negative charge?", ["Proton", "Neutron", "Electron", "Nucleus"], "Electron", "Electrons carry negative electric charge."],
  ["Which is the nearest star to Earth?", ["Sirius", "The Sun", "Proxima Centauri", "Polaris"], "The Sun", "The Sun is the closest star to Earth."],
  ["Which planet rotates on its side?", ["Uranus", "Mars", "Mercury", "Jupiter"], "Uranus", "Uranus has an extreme axial tilt and appears to rotate on its side."],
].map(([question, options, answer, explanation]) => ({
  question,
  options,
  answer,
  explanation
})));

const app = document.querySelector("#app");
const themeToggle = document.querySelector("#themeToggle");
const latestScore = document.querySelector("#latestScore");

// Central state keeps navigation, answers, scoring, and timing in one place.
const state = {
  selectedCount: 10,
  quizQuestions: [],
  currentIndex: 0,
  answers: [],
  startedAt: null,
  timerId: null,
  elapsedSeconds: 0
};

function shuffleArray(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function saveLatestScore(score, total) {
  localStorage.setItem("gkQuizLatestScore", JSON.stringify({
    score,
    total,
    date: new Date().toLocaleDateString()
  }));
  renderLatestScore();
}

function renderLatestScore() {
  const stored = localStorage.getItem("gkQuizLatestScore");
  if (!stored) {
    latestScore.textContent = "";
    return;
  }

  const score = JSON.parse(stored);
  latestScore.textContent = `Latest score: ${score.score}/${score.total} on ${score.date}`;
}

function playTone(type) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.frequency.value = type === "correct" ? 720 : 180;
  gain.gain.setValueAtTime(0.08, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.18);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.18);
}

function startTimer() {
  clearInterval(state.timerId);
  state.startedAt = Date.now();
  state.elapsedSeconds = 0;
  state.timerId = setInterval(() => {
    state.elapsedSeconds = Math.floor((Date.now() - state.startedAt) / 1000);
    const timer = document.querySelector("#timer");
    if (timer) timer.textContent = formatTime(state.elapsedSeconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerId);
}

function renderHome() {
  stopTimer();
  app.innerHTML = `
    <section class="hero-grid" aria-labelledby="homeTitle">
      <div class="hero-copy">
        <p class="eyebrow">Student quiz dashboard</p>
        <h1 id="homeTitle">General Knowledge Quiz</h1>
        <p>Practice with a polished, randomized quiz experience across science, geography, history, technology, sports, space, current affairs, and mathematics.</p>
        <div class="topic-cloud" aria-label="Quiz topics">
          <span>Science</span>
          <span>Geography</span>
          <span>History</span>
          <span>Technology</span>
          <span>Sports</span>
          <span>Space</span>
          <span>Current affairs</span>
          <span>Mathematics</span>
        </div>
        <div class="stats-row" aria-label="Quiz highlights">
          <div class="mini-stat"><strong>200</strong><span>question pool</span></div>
          <div class="mini-stat"><strong>8</strong><span>topic areas</span></div>
          <div class="mini-stat"><strong>Live</strong><span>review feedback</span></div>
        </div>
      </div>

      <section class="panel" aria-label="Quiz setup">
        <div class="panel-badge">Ready when you are</div>
        <h2>Start a new quiz</h2>
        <p>Select how many questions you want, then begin when ready.</p>
        <div class="field">
          <label for="questionCount">Number of questions</label>
          <select id="questionCount">
            <option value="5">5 questions</option>
            <option value="10" selected>10 questions</option>
            <option value="15">15 questions</option>
            <option value="20">20 questions</option>
            <option value="50">50 questions</option>
            <option value="100">100 questions</option>
            <option value="150">150 questions</option>
            <option value="200">200 questions</option>
          </select>
        </div>
        <div class="quiz-preview" aria-label="Quiz features">
          <span>Randomized questions</span>
          <span>Timer included</span>
          <span>Saved latest score</span>
        </div>
        <button class="btn btn-primary" id="startQuiz" type="button">Start Quiz</button>
      </section>
    </section>
  `;

  document.querySelector("#questionCount").value = state.selectedCount;
  document.querySelector("#questionCount").addEventListener("change", (event) => {
    state.selectedCount = Number(event.target.value);
  });
  document.querySelector("#startQuiz").addEventListener("click", startQuiz);
}

function startQuiz() {
  // Each retake creates a fresh randomized set and clears all previous answers.
  state.quizQuestions = shuffleArray(questions).slice(0, state.selectedCount);
  state.answers = Array.from({ length: state.selectedCount }, () => ({
    selected: null,
    isCorrect: false,
    locked: false,
    showExplanation: false
  }));
  state.currentIndex = 0;
  startTimer();
  renderQuestion();
}

function renderQuestion() {
  const currentQuestion = state.quizQuestions[state.currentIndex];
  const answerState = state.answers[state.currentIndex];
  const progress = ((state.currentIndex + 1) / state.quizQuestions.length) * 100;

  app.innerHTML = `
    <section class="quiz-card" aria-labelledby="questionTitle">
      <div class="quiz-top">
        <span class="question-count">Question ${state.currentIndex + 1} of ${state.quizQuestions.length}</span>
        <span class="timer" aria-label="Elapsed time">Time <span id="timer">${formatTime(state.elapsedSeconds)}</span></span>
      </div>

      <div class="progress-track" aria-label="Quiz progress">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>

      <h2 class="question-title" id="questionTitle">${currentQuestion.question}</h2>

      <form class="options" id="optionsForm">
        ${currentQuestion.options.map((option) => optionTemplate(option, currentQuestion, answerState)).join("")}
      </form>

      <div class="explanation ${answerState.showExplanation ? "show" : ""}" id="explanationBox">
        <strong>Correct Answer: ${currentQuestion.answer}</strong>
        <p>${currentQuestion.explanation}</p>
      </div>

      <div class="actions">
        <button class="btn btn-secondary" id="previousBtn" type="button" ${state.currentIndex === 0 ? "disabled" : ""}>Previous</button>
        <div class="actions">
          ${answerState.locked && !answerState.isCorrect ? '<button class="btn btn-ghost" id="reviewBtn" type="button">Review Answer</button>' : ""}
          <button class="btn btn-primary" id="nextBtn" type="button">${state.currentIndex === state.quizQuestions.length - 1 ? "Finish Quiz" : "Next"}</button>
        </div>
      </div>
    </section>
  `;

  document.querySelectorAll("input[name='answer']").forEach((input) => {
    input.addEventListener("change", () => submitAnswer(input.value));
  });

  document.querySelector("#previousBtn").addEventListener("click", () => {
    state.currentIndex -= 1;
    renderQuestion();
  });

  document.querySelector("#nextBtn").addEventListener("click", () => {
    if (state.currentIndex === state.quizQuestions.length - 1) {
      renderSummary();
      return;
    }
    state.currentIndex += 1;
    renderQuestion();
  });

  const reviewBtn = document.querySelector("#reviewBtn");
  if (reviewBtn) {
    reviewBtn.addEventListener("click", () => {
      state.answers[state.currentIndex].showExplanation = true;
      document.querySelector("#explanationBox").classList.add("show");
    });
  }
}

function optionTemplate(option, question, answerState) {
  const isSelected = answerState.selected === option;
  const isCorrectOption = answerState.locked && option === question.answer;
  const isWrongSelection = answerState.locked && isSelected && option !== question.answer;
  const statusClass = isCorrectOption ? "correct" : isWrongSelection ? "wrong" : "";

  return `
    <label class="option ${statusClass}">
      <input
        type="radio"
        name="answer"
        value="${option}"
        ${isSelected ? "checked" : ""}
        ${answerState.locked ? "disabled" : ""}
      >
      <span>${option}</span>
    </label>
  `;
}

function submitAnswer(selectedOption) {
  // Lock the selected answer immediately so it cannot be changed afterward.
  const currentQuestion = state.quizQuestions[state.currentIndex];
  const isCorrect = selectedOption === currentQuestion.answer;
  state.answers[state.currentIndex] = {
    selected: selectedOption,
    isCorrect,
    locked: true,
    showExplanation: false
  };
  playTone(isCorrect ? "correct" : "wrong");
  renderQuestion();
}

function calculateResults() {
  const correct = state.answers.filter((answer) => answer.isCorrect).length;
  const wrong = state.quizQuestions.length - correct;
  const percentage = Math.round((correct / state.quizQuestions.length) * 100);
  return { correct, wrong, percentage };
}

function renderSummary() {
  stopTimer();
  const results = calculateResults();
  const passStatus = results.percentage >= 60 ? "Pass" : "Fail";
  saveLatestScore(results.correct, state.quizQuestions.length);

  app.innerHTML = `
    <section class="summary-card" aria-labelledby="summaryTitle">
      <div class="summary-header">
        <div class="score-ring" style="--score: ${results.percentage * 3.6}deg">
          <div class="score-ring-inner">
            <div>${results.percentage}%<span>${passStatus}</span></div>
          </div>
        </div>
        <div>
          <p class="eyebrow">Quiz complete</p>
          <h2 id="summaryTitle">Final Summary</h2>
          <p>You answered ${results.correct} out of ${state.quizQuestions.length} questions correctly in ${formatTime(state.elapsedSeconds)}.</p>
        </div>
      </div>

      <div class="summary-stats" aria-label="Score breakdown">
        <div class="summary-stat"><strong>${state.quizQuestions.length}</strong><span>Total</span></div>
        <div class="summary-stat"><strong>${results.correct}</strong><span>Correct</span></div>
        <div class="summary-stat"><strong>${results.wrong}</strong><span>Wrong</span></div>
        <div class="summary-stat"><strong>${passStatus}</strong><span>Status</span></div>
      </div>

      <h3>Question Review</h3>
      <div class="question-list">
        ${state.quizQuestions.map((question, index) => summaryItemTemplate(question, index)).join("")}
      </div>

      <div class="actions">
        <button class="btn btn-secondary" id="homeBtn" type="button">Back to Home</button>
        <button class="btn btn-primary" id="retakeBtn" type="button">Retake Quiz</button>
      </div>
    </section>
  `;

  document.querySelectorAll(".summary-item").forEach((button) => {
    button.addEventListener("click", () => renderReview(Number(button.dataset.index)));
  });
  document.querySelector("#homeBtn").addEventListener("click", renderHome);
  document.querySelector("#retakeBtn").addEventListener("click", startQuiz);
}

function summaryItemTemplate(question, index) {
  const answer = state.answers[index];
  const status = answer.isCorrect ? "correct" : "wrong";
  const statusText = answer.isCorrect ? "Correct" : "Wrong";

  return `
    <button class="summary-item" type="button" data-index="${index}">
      <strong>${index + 1}</strong>
      <span>${question.question}</span>
      <span class="status-pill ${status}">${statusText}</span>
    </button>
  `;
}

function renderReview(index) {
  const question = state.quizQuestions[index];
  const answer = state.answers[index];
  const statusText = answer.isCorrect ? "Correct" : "Wrong";

  app.innerHTML = `
    <section class="review-card" aria-labelledby="reviewTitle">
      <p class="eyebrow">Detailed review</p>
      <h2 id="reviewTitle">Question ${index + 1}: ${statusText}</h2>
      <div class="review-detail">
        <div class="detail-box">
          <strong>Question</strong>
          <span>${question.question}</span>
        </div>
        <div class="detail-box">
          <strong>Your Answer</strong>
          <span>${answer.selected || "No answer selected"}</span>
        </div>
        <div class="detail-box">
          <strong>Correct Answer</strong>
          <span>${question.answer}</span>
        </div>
        <div class="detail-box">
          <strong>Explanation</strong>
          <span>${question.explanation}</span>
        </div>
      </div>
      <div class="actions">
        <button class="btn btn-secondary" id="summaryBtn" type="button">Back to Summary</button>
        <button class="btn btn-primary" id="retakeBtn" type="button">Retake Quiz</button>
      </div>
    </section>
  `;

  document.querySelector("#summaryBtn").addEventListener("click", renderSummary);
  document.querySelector("#retakeBtn").addEventListener("click", startQuiz);
}

function setupTheme() {
  const savedTheme = localStorage.getItem("gkQuizTheme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("gkQuizTheme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeButton();
  });
}

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark");
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "L" : "D";
  themeToggle.querySelector(".theme-label").textContent = isDark ? "Light" : "Dark";
}

setupTheme();
renderLatestScore();
renderHome();
