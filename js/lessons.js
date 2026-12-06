const lessons = [

    // ==================================================
    // BEGINNER LEVEL
    // ==================================================

    {
        id: 1,
        level: "Beginner",
        title: "Introduction to HTML",
        duration: "15 minutes",
        description: "Understand HTML and its role in creating websites.",

        content: `
            <h2>What is HTML?</h2>

            <p>
                HTML stands for <strong>HyperText Markup Language</strong>.
                It is the standard language used to structure content on websites.
            </p>

            <p>
                HTML tells a web browser what different parts of a webpage represent.
                For example, it identifies headings, paragraphs, images, links,
                tables and forms.
            </p>

            <h3>Is HTML a programming language?</h3>

            <p>
                HTML is a markup language rather than a programming language.
                It structures information but does not independently perform
                programming operations such as calculations and decision-making.
            </p>

            <h3>How HTML works</h3>

            <p>
                When you open a webpage, your browser reads the HTML document
                and displays its contents.
            </p>

            <h3>Real-life example</h3>

            <p>
                Imagine building a house. HTML provides the structure:
                rooms, doors and windows. CSS provides the appearance,
                while JavaScript adds interactive features.
            </p>

            <h3>Your first HTML code</h3>

            <pre><code>&lt;h1&gt;Welcome to Jans Tech&lt;/h1&gt;
&lt;p&gt;I am learning HTML.&lt;/p&gt;</code></pre>

            <p>
                The h1 element creates a large heading. The p element creates
                a paragraph below the heading.
            </p>

            <h3>Where HTML is used</h3>

            <ul>
                <li>Business websites</li>
                <li>Online shopping platforms</li>
                <li>School websites</li>
                <li>News websites</li>
                <li>Personal portfolios</li>
            </ul>
        `,

        example: `<h1>Welcome to Jans Tech</h1>
<p>My name is Alex. I am learning HTML.</p>
<p>HTML is used to create webpages.</p>`,

        realLife: "A school website uses HTML to display its name, courses, admission information and contact details.",

        task: "Create a webpage with a heading saying My First Website and two paragraphs introducing yourself.",

        quiz: [
            {
                question: "What does HTML stand for?",
                options: [
                    "HyperText Markup Language",
                    "HighText Machine Language",
                    "Hyperlink Text Management Language"
                ],
                answer: 0
            },
            {
                question: "What is the main purpose of HTML?",
                options: [
                    "To style websites",
                    "To structure webpage content",
                    "To manage databases"
                ],
                answer: 1
            }
        ]
    },

    {
        id: 2,
        level: "Beginner",
        title: "HTML Document Structure",
        duration: "20 minutes",
        description: "Learn the basic structure of every HTML document.",

        content: `
            <h2>The HTML document structure</h2>

            <p>
                Every standard HTML page follows a basic structure.
                This structure helps browsers understand and display your webpage.
            </p>

            <h3>Example of a complete HTML document</h3>

            <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;My Website&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Hello World&lt;/h1&gt;
    &lt;p&gt;Welcome to my website.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

            <h3>Explanation of each part</h3>

            <ul>
                <li><strong>DOCTYPE:</strong> Tells the browser to use modern HTML.</li>
                <li><strong>html:</strong> The root element of the document.</li>
                <li><strong>head:</strong> Contains page information and settings.</li>
                <li><strong>meta:</strong> Provides information such as character encoding.</li>
                <li><strong>title:</strong> Sets the browser tab title.</li>
                <li><strong>body:</strong> Contains the visible webpage content.</li>
            </ul>

            <h3>Real-life example</h3>

            <p>
                When creating a school website, the head section can contain
                the page title and settings, while the body contains the
                school logo, courses, admission details and announcements.
            </p>

            <h3>Important rule</h3>

            <p>
                Most HTML elements have an opening tag and a closing tag.
                The content is placed between them.
            </p>
        `,

        example: `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Student Profile</title>
</head>
<body>
    <h1>Student Profile</h1>
    <p>Name: Jane Doe</p>
    <p>Course: Computer Science</p>
</body>
</html>`,

        realLife: "A student profile webpage uses the document body to display the student's name, course and other information.",

        task: "Create a complete HTML document with your name as the title and your personal information inside the body.",

        quiz: [
            {
                question: "Which element contains visible webpage content?",
                options: ["head", "body", "title"],
                answer: 1
            },
            {
                question: "What does DOCTYPE do?",
                options: [
                    "Declares the document type",
                    "Creates a heading",
                    "Adds an image"
                ],
                answer: 0
            }
        ]
    },

    {
        id: 3,
        level: "Beginner",
        title: "HTML Elements and Tags",
        duration: "20 minutes",
        description: "Understand opening tags, closing tags and elements.",

        content: `
            <h2>Understanding HTML tags</h2>

            <p>
                HTML tags are instructions written inside angle brackets.
                They tell the browser how to interpret different content.
            </p>

            <h3>Example</h3>

            <pre><code>&lt;p&gt;This is a paragraph.&lt;/p&gt;</code></pre>

            <p>
                The first part is the opening tag. The last part is the closing
                tag. The text between them is the content.
            </p>

            <h3>Common HTML elements</h3>

            <ul>
                <li><code>&lt;h1&gt;</code> – Main heading</li>
                <li><code>&lt;p&gt;</code> – Paragraph</li>
                <li><code>&lt;div&gt;</code> – General content container</li>
                <li><code>&lt;span&gt;</code> – Inline content container</li>
                <li><code>&lt;strong&gt;</code> – Important text</li>
            </ul>

            <h3>Elements without closing tags</h3>

            <p>
                Some elements are void elements. They do not wrap content
                and do not require closing tags.
            </p>

            <pre><code>&lt;br&gt;
&lt;hr&gt;
&lt;img src="photo.jpg" alt="My photo"&gt;</code></pre>

            <h3>Real-life example</h3>

            <p>
                On a news website, a heading identifies the article title,
                paragraphs contain the story, and images illustrate the news.
            </p>
        `,

        example: `<h1>My School</h1>
<p>Welcome to our school website.</p>
<strong>Admissions are open.</strong>
<hr>
<p>Apply today.</p>`,

        realLife: "A news article uses headings, paragraphs, images and horizontal separators to organise its content.",

        task: "Create a simple school announcement using at least five different HTML elements.",

        quiz: [
            {
                question: "Which symbol is used to write HTML tags?",
                options: ["{ }", "< >", "( )"],
                answer: 1
            },
            {
                question: "Which is a void element?",
                options: ["p", "h1", "br"],
                answer: 2
            }
        ]
    },

    {
        id: 4,
        level: "Beginner",
        title: "Headings and Paragraphs",
        duration: "15 minutes",
        description: "Organise webpage information using headings and paragraphs.",

        content: `
            <h2>HTML headings</h2>

            <p>
                HTML provides six heading levels, from h1 to h6.
                The h1 heading is the highest-level heading, while h6
                is the lowest-level heading.
            </p>

            <pre><code>&lt;h1&gt;Main Website Title&lt;/h1&gt;
&lt;h2&gt;About Us&lt;/h2&gt;
&lt;h3&gt;Our History&lt;/h3&gt;
&lt;h4&gt;Our Mission&lt;/h4&gt;
&lt;h5&gt;Our Team&lt;/h5&gt;
&lt;h6&gt;Additional Information&lt;/h6&gt;</code></pre>

            <h3>Paragraphs</h3>

            <p>
                The paragraph element is written using the p tag.
                It is used to organise blocks of written information.
            </p>

            <pre><code>&lt;p&gt;
    Jans Tech provides learning resources
    for people interested in web development.
&lt;/p&gt;</code></pre>

            <h3>Why heading levels matter</h3>

            <p>
                Proper headings make content easier to read, navigate
                and understand. They also help assistive technologies
                interpret page structure.
            </p>

            <h3>Real-life example</h3>

            <p>
                A college website may use h1 for the college name,
                h2 for departments and h3 for individual courses.
            </p>
        `,

        example: `<h1>Kisii College</h1>
<h2>Departments</h2>
<h3>Information Technology</h3>
<p>Learn programming, networking and web development.</p>`,

        realLife: "A college website organises departments and courses using different heading levels.",

        task: "Create a college webpage with one main heading, three subheadings and a paragraph under each subheading.",

        quiz: [
            {
                question: "What is the highest HTML heading level?",
                options: ["h6", "h1", "h3"],
                answer: 1
            }
        ]
    },

    {
        id: 5,
        level: "Beginner",
        title: "Text Formatting",
        duration: "20 minutes",
        description: "Make text meaningful using HTML formatting elements.",

        content: `
            <h2>Text formatting in HTML</h2>

            <p>
                HTML provides elements for showing emphasis, importance,
                highlighted text and other text meanings.
            </p>

            <pre><code>&lt;strong&gt;Important information&lt;/strong&gt;
&lt;em&gt;Emphasised information&lt;/em&gt;
&lt;mark&gt;Highlighted text&lt;/mark&gt;
&lt;small&gt;Small text&lt;/small&gt;
&lt;del&gt;Deleted text&lt;/del&gt;
&lt;ins&gt;Inserted text&lt;/ins&gt;
&lt;sub&gt;Subscript&lt;/sub&gt;
&lt;sup&gt;Superscript&lt;/sup&gt;</code></pre>

            <h3>Understanding the elements</h3>

            <ul>
                <li><strong>strong:</strong> Indicates important content.</li>
                <li><strong>em:</strong> Adds emphasis to content.</li>
                <li><strong>mark:</strong> Highlights text.</li>
                <li><strong>small:</strong> Represents smaller side comments.</li>
                <li><strong>del:</strong> Represents removed content.</li>
                <li><strong>ins:</strong> Represents inserted content.</li>
                <li><strong>sub:</strong> Displays subscript text.</li>
                <li><strong>sup:</strong> Displays superscript text.</li>
            </ul>

            <h3>Real-life example</h3>

            <p>
                An online shop can use the del element to show an old price
                and the strong element to emphasise a new promotional price.
            </p>

            <pre><code>&lt;p&gt;
    Old price: &lt;del&gt;KSh 2,000&lt;/del&gt;
    New price: &lt;strong&gt;KSh 1,500&lt;/strong&gt;
&lt;/p&gt;</code></pre>
        `,

        example: `<h2>Product Offer</h2>
<p>Old price: <del>KSh 2,000</del></p>
<p>New price: <strong>KSh 1,500</strong></p>
<p><mark>Offer ends today!</mark></p>`,

        realLife: "An online shop uses formatting elements to distinguish discounted prices from original prices.",

        task: "Create a product advertisement using at least five text formatting elements.",

        quiz: [
            {
                question: "Which element represents important text?",
                options: ["strong", "small", "sub"],
                answer: 0
            }
        ]
    },

    {
        id: 6,
        level: "Beginner",
        title: "Links and Images",
        duration: "25 minutes",
        description: "Add hyperlinks and images to your webpages.",

        content: `
            <h2>HTML hyperlinks</h2>

            <p>
                Links allow users to move from one webpage to another.
                The a element creates a hyperlink.
            </p>

            <pre><code>&lt;a href="https://www.google.com"&gt;
    Visit Google
&lt;/a&gt;</code></pre>

            <p>
                The href attribute specifies the destination of the link.
            </p>

            <h3>Opening links in a new tab</h3>

            <pre><code>&lt;a href="https://www.google.com"
   target="_blank"
   rel="noopener"&gt;
   Open Google
&lt;/a&gt;</code></pre>

            <h3>Adding images</h3>

            <p>
                The img element displays an image. The src attribute
                specifies the image location, while alt describes the image.
            </p>

            <pre><code>&lt;img src="student.jpg"
     alt="A student studying"
     width="300"&gt;</code></pre>

            <h3>Real-life example</h3>

            <p>
                A restaurant website can show food photographs and provide
                links to its menu, location and online ordering page.
            </p>

            <h3>Important accessibility rule</h3>

            <p>
                Always provide useful alternative text for meaningful images.
                This helps users who cannot see the image.
            </p>
        `,

        example: `<h1>My Favourite Website</h1>
<a href="https://www.w3schools.com" target="_blank" rel="noopener">Read More</a>
<br><br>
<img src="https://picsum.photos/300/180" alt="Example landscape" width="300">`,

        realLife: "A restaurant website displays food images and links customers to its menu and ordering services.",

        task: "Create a webpage containing two links and two images. Add meaningful alt text to both images.",

        quiz: [
            {
                question: "Which attribute specifies an image location?",
                options: ["href", "src", "alt"],
                answer: 1
            },
            {
                question: "Which attribute describes an image?",
                options: ["alt", "target", "width"],
                answer: 0
            }
        ]
    },

    // ==================================================
    // INTERMEDIATE LEVEL
    // ==================================================

    {
        id: 7,
        level: "Intermediate",
        title: "HTML Lists",
        duration: "20 minutes",
        description: "Create ordered, unordered and description lists.",

        content: `
            <h2>HTML lists</h2>

            <p>
                Lists organise related information into groups.
                HTML supports ordered lists, unordered lists and description lists.
            </p>

            <h3>Unordered lists</h3>

            <p>
                An unordered list uses bullet points.
                It is useful when the order of items does not matter.
            </p>

            <pre><code>&lt;ul&gt;
    &lt;li&gt;HTML&lt;/li&gt;
    &lt;li&gt;CSS&lt;/li&gt;
    &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ul&gt;</code></pre>

            <h3>Ordered lists</h3>

            <p>
                An ordered list numbers its items.
                It is useful for instructions and processes.
            </p>

            <pre><code>&lt;ol&gt;
    &lt;li&gt;Open your browser&lt;/li&gt;
    &lt;li&gt;Visit the website&lt;/li&gt;
    &lt;li&gt;Create an account&lt;/li&gt;
&lt;/ol&gt;</code></pre>

            <h3>Description lists</h3>

            <pre><code>&lt;dl&gt;
    &lt;dt&gt;HTML&lt;/dt&gt;
    &lt;dd&gt;Structures webpages.&lt;/dd&gt;
&lt;/dl&gt;</code></pre>

            <h3>Real-life example</h3>

            <p>
                An online shopping website can use an unordered list
                for product categories and an ordered list for checkout steps.
            </p>
        `,

        example: `<h2>Shopping List</h2>
<ul>
    <li>Bread</li>
    <li>Milk</li>
    <li>Rice</li>
</ul>
<h2>Checkout Steps</h2>
<ol>
    <li>Select products</li>
    <li>Enter delivery details</li>
    <li>Make payment</li>
</ol>`,

        realLife: "An e-commerce website uses lists to organise product categories and customer checkout instructions.",

        task: "Create a shopping webpage with an unordered shopping list and an ordered checkout process.",

        quiz: [
            {
                question: "Which element creates a numbered list?",
                options: ["ul", "ol", "dl"],
                answer: 1
            }
        ]
    },

    {
        id: 8,
        level: "Intermediate",
        title: "HTML Tables",
        duration: "25 minutes",
        description: "Display structured information using tables.",

        content: `
            <h2>HTML tables</h2>

            <p>
                Tables display information in rows and columns.
                They are useful when comparing related information.
            </p>

            <h3>Important table elements</h3>

            <ul>
                <li><strong>table:</strong> Creates the table.</li>
                <li><strong>tr:</strong> Creates a table row.</li>
                <li><strong>th:</strong> Creates a header cell.</li>
                <li><strong>td:</strong> Creates a data cell.</li>
                <li><strong>caption:</strong> Adds a table title.</li>
                <li><strong>thead:</strong> Groups header rows.</li>
                <li><strong>tbody:</strong> Groups the main table content.</li>
            </ul>

            <h3>Example</h3>

            <pre><code>&lt;table border="1"&gt;
    &lt;tr&gt;
        &lt;th&gt;Name&lt;/th&gt;
        &lt;th&gt;Course&lt;/th&gt;
    &lt;/tr&gt;
    &lt;tr&gt;
        &lt;td&gt;Jane&lt;/td&gt;
        &lt;td&gt;ICT&lt;/td&gt;
    &lt;/tr&gt;
&lt;/table&gt;</code></pre>

            <h3>Real-life example</h3>

            <p>
                A school can use a table to display students, admission numbers,
                courses and examination results.
            </p>

            <p>
                For modern websites, use CSS to style tables instead of
                relying on the old border attribute.
            </p>
        `,

        example: `<table>
    <thead>
        <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Marks</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Jane</td>
            <td>ICT</td>
            <td>85</td>
        </tr>
        <tr>
            <td>Peter</td>
            <td>Business</td>
            <td>78</td>
        </tr>
    </tbody>
</table>`,

        realLife: "A school results portal can display student names, courses and marks in a structured table.",

        task: "Create a student results table with at least five students and three columns.",

        quiz: [
            {
                question: "Which element creates a table row?",
                options: ["td", "tr", "th"],
                answer: 1
            }
        ]
    },

    {
        id: 9,
        level: "Intermediate",
        title: "HTML Forms",
        duration: "35 minutes",
        description: "Collect information from users through forms.",

        content: `
            <h2>HTML forms</h2>

            <p>
                Forms allow websites to collect information from users.
                They are used for registration, login, contact and feedback.
            </p>

            <h3>Basic form example</h3>

            <pre><code>&lt;form action="/register" method="post"&gt;

    &lt;label for="name"&gt;Full Name&lt;/label&gt;
    &lt;input type="text" id="name" name="name"
           required&gt;

    &lt;label for="email"&gt;Email&lt;/label&gt;
    &lt;input type="email" id="email" name="email"
           required&gt;

    &lt;button type="submit"&gt;Register&lt;/button&gt;

&lt;/form&gt;</code></pre>

            <h3>Common input types</h3>

            <ul>
                <li>text – Text input</li>
                <li>email – Email address</li>
                <li>password – Password field</li>
                <li>number – Numeric input</li>
                <li>date – Date selection</li>
                <li>radio – Select one option</li>
                <li>checkbox – Select multiple options</li>
                <li>file – Upload a file</li>
            </ul>

            <h3>Other form elements</h3>

            <pre><code>&lt;textarea&gt;&lt;/textarea&gt;
&lt;select&gt;
    &lt;option&gt;Computer Science&lt;/option&gt;
    &lt;option&gt;Business&lt;/option&gt;
&lt;/select&gt;</code></pre>

            <h3>Understanding form attributes</h3>

            <p>
                The action attribute specifies where form data is sent.
                The method attribute specifies how the data is submitted.
                The required attribute makes a field compulsory.
            </p>

            <h3>Real-life example</h3>

            <p>
                A college admission website uses forms to collect a student's
                name, email address, course and contact information.
            </p>

            <p>
                HTML creates the form interface. A backend application is
                normally required to securely process and store submitted data.
            </p>
        `,

        example: `<h2>Student Registration</h2>
<form>
    <label for="student">Full Name</label><br>
    <input type="text" id="student" required><br><br>

    <label for="course">Choose Course</label><br>
    <select id="course">
        <option>Computer Science</option>
        <option>Business</option>
    </select><br><br>

    <button type="submit">Register</button>
</form>`,

        realLife: "A college uses an online admission form to collect information from prospective students.",

        task: "Build a student registration form with name, email, password, course selection and a submit button.",

        quiz: [
            {
                question: "Which input type is designed for email addresses?",
                options: ["text", "email", "password"],
                answer: 1
            },
            {
                question: "Which attribute makes an input compulsory?",
                options: ["required", "checked", "target"],
                answer: 0
            }
        ]
    },

    {
        id: 10,
        level: "Intermediate",
        title: "HTML Attributes",
        duration: "20 minutes",
        description: "Use attributes to provide extra information about elements.",

        content: `
            <h2>HTML attributes</h2>

            <p>
                Attributes provide additional information about HTML elements.
                They are normally written inside an opening tag.
            </p>

            <h3>Example</h3>

            <pre><code>&lt;a href="https://example.com"
   target="_blank"&gt;
   Visit Website
&lt;/a&gt;</code></pre>

            <p>
                Here, href defines the link destination and target controls
                where the linked page opens.
            </p>

            <h3>Common attributes</h3>

            <ul>
                <li>id – Gives an element a unique identifier.</li>
                <li>class – Groups elements for styling or scripting.</li>
                <li>href – Specifies a link destination.</li>
                <li>src – Specifies a resource location.</li>
                <li>alt – Describes an image.</li>
                <li>title – Provides additional information.</li>
                <li>style – Adds inline CSS.</li>
                <li>disabled – Disables a form control.</li>
                <li>placeholder – Displays a hint in an input.</li>
            </ul>

            <h3>id versus class</h3>

            <p>
                An id should uniquely identify one element within a page.
                A class can be reused on multiple elements.
            </p>

            <pre><code>&lt;h1 id="main-title"&gt;Welcome&lt;/h1&gt;

&lt;p class="description"&gt;First paragraph&lt;/p&gt;
&lt;p class="description"&gt;Second paragraph&lt;/p&gt;</code></pre>

            <h3>Real-life example</h3>

            <p>
                A student registration form can use id attributes to connect
                labels to inputs and class attributes to style similar fields.
            </p>
        `,

        example: `<h1 id="school-title">Jans College</h1>
<p class="description">Welcome to our website.</p>
<p class="description">Explore our courses.</p>
<a href="https://www.w3schools.com">Read More</a>`,

        realLife: "A registration form uses unique IDs to connect labels to their fields and classes to style similar fields.",

        task: "Create a webpage using id, class, title, href and alt attributes.",

        quiz: [
            {
                question: "Which attribute should identify one unique element?",
                options: ["class", "id", "style"],
                answer: 1
            }
        ]
    },

    {
        id: 11,
        level: "Intermediate",
        title: "Semantic HTML",
        duration: "30 minutes",
        description: "Create meaningful webpage structures using semantic elements.",

        content: `
            <h2>What is semantic HTML?</h2>

            <p>
                Semantic HTML uses elements whose names describe the purpose
                of their content.
            </p>

            <h3>Important semantic elements</h3>

            <ul>
                <li><strong>header:</strong> Introductory content or page header.</li>
                <li><strong>nav:</strong> Navigation links.</li>
                <li><strong>main:</strong> Main page content.</li>
                <li><strong>section:</strong> A thematic section.</li>
                <li><strong>article:</strong> Independent content.</li>
                <li><strong>aside:</strong> Related supplementary content.</li>
                <li><strong>footer:</strong> Footer information.</li>
            </ul>

            <h3>Example structure</h3>

            <pre><code>&lt;header&gt;
    &lt;h1&gt;My News Website&lt;/h1&gt;
&lt;/header&gt;

&lt;nav&gt;
    &lt;a href="#"&gt;Home&lt;/a&gt;
    &lt;a href="#"&gt;News&lt;/a&gt;
&lt;/nav&gt;

&lt;main&gt;
    &lt;article&gt;
        &lt;h2&gt;Latest News&lt;/h2&gt;
        &lt;p&gt;News content goes here.&lt;/p&gt;
    &lt;/article&gt;
&lt;/main&gt;

&lt;footer&gt;
    &lt;p&gt;Copyright 2026&lt;/p&gt;
&lt;/footer&gt;</code></pre>

            <h3>Why semantic HTML matters</h3>

            <ul>
                <li>Improves page organisation.</li>
                <li>Helps accessibility.</li>
                <li>Makes code easier to understand.</li>
                <li>Helps search engines understand page structure.</li>
            </ul>

            <h3>Real-life example</h3>

            <p>
                A news website can use article elements for individual stories,
                navigation for its menu and a footer for contact information.
            </p>
        `,

        example: `<header>
    <h1>Jans News</h1>
</header>
<nav>
    <a href="#">Home</a>
    <a href="#">Technology</a>
</nav>
<main>
    <article>
        <h2>Technology Today</h2>
        <p>Technology is changing how we learn.</p>
    </article>
</main>
<footer>Jans News</footer>`,

        realLife: "A news platform uses semantic elements to separate its header, navigation, articles and footer.",

        task: "Create a news webpage using header, nav, main, article, section, aside and footer.",

        quiz: [
            {
                question: "Which element contains the main content of a page?",
                options: ["footer", "main", "aside"],
                answer: 1
            }
        ]
    },

    {
        id: 12,
        level: "Intermediate",
        title: "Audio and Video",
        duration: "25 minutes",
        description: "Embed multimedia content into webpages.",

        content: `
            <h2>HTML audio</h2>

            <p>
                The audio element allows you to add sound files to a webpage.
            </p>

            <pre><code>&lt;audio controls&gt;
    &lt;source src="music.mp3" type="audio/mpeg"&gt;
    Your browser does not support audio.
&lt;/audio&gt;</code></pre>

            <h3>HTML video</h3>

            <p>
                The video element displays video files.
            </p>

            <pre><code>&lt;video width="500" controls&gt;
    &lt;source src="lesson.mp4" type="video/mp4"&gt;
    Your browser does not support video.
&lt;/video&gt;</code></pre>

            <h3>Useful attributes</h3>

            <ul>
                <li>controls – Displays playback controls.</li>
                <li>autoplay – Requests automatic playback.</li>
                <li>muted – Starts muted.</li>
                <li>loop – Repeats the media.</li>
                <li>poster – Displays a preview image for video.</li>
            </ul>

            <h3>Real-life example</h3>

            <p>
                An online learning platform can provide recorded lessons
                using the video element and spoken instructions using audio.
            </p>
        `,

        example: `<h2>Learning Video</h2>
<video width="100%" controls poster="https://picsum.photos/600/300">
    <source src="lesson.mp4" type="video/mp4">
    Your browser does not support video.
</video>`,

        realLife: "An online classroom can display recorded lectures and educational audio for learners.",

        task: "Create a webpage with an audio player and a video player. Use your own media files.",

        quiz: [
            {
                question: "Which attribute displays media controls?",
                options: ["controls", "poster", "alt"],
                answer: 0
            }
        ]
    },

    // ==================================================
    // EXPERT LEVEL
    // ==================================================

    {
        id: 13,
        level: "Expert",
        title: "Metadata and SEO",
        duration: "30 minutes",
        description: "Prepare webpages for search engines and proper display.",

        content: `
            <h2>HTML metadata</h2>

            <p>
                Metadata provides information about a webpage.
                It is normally placed inside the head element.
            </p>

            <h3>Important metadata</h3>

            <pre><code>&lt;meta charset="UTF-8"&gt;

&lt;meta name="viewport"
content="width=device-width, initial-scale=1.0"&gt;

&lt;meta name="description"
content="Learn HTML at Jans Tech."&gt;

&lt;title&gt;Jans Tech HTML Journey&lt;/title&gt;</code></pre>

            <h3>Understanding the code</h3>

            <ul>
                <li>charset defines character encoding.</li>
                <li>viewport helps pages display correctly on mobile devices.</li>
                <li>description summarises the webpage.</li>
                <li>title identifies the webpage in browser tabs and search results.</li>
            </ul>

            <h3>What is SEO?</h3>

            <p>
                Search Engine Optimisation involves improving a website so
                search engines can understand and present its content.
            </p>

            <p>
                Good HTML structure, descriptive titles, meaningful headings,
                accessible images and useful content can support SEO.
                Metadata alone does not guarantee high search rankings.
            </p>

            <h3>Real-life example</h3>

            <p>
                A business website selling computers can use descriptive page
                titles and useful descriptions to help visitors understand
                what each page offers.
            </p>
        `,

        example: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Affordable computers and accessories.">
    <title>Jans Computers | Shop Online</title>
</head>
<body>
    <h1>Jans Computers</h1>
    <p>Find computers and accessories.</p>
</body>
</html>`,

        realLife: "An online computer shop uses descriptive page titles and summaries to help visitors identify its products.",

        task: "Create a webpage head section with a title, description, character encoding and viewport metadata.",

        quiz: [
            {
                question: "Where is metadata normally placed?",
                options: ["body", "head", "footer"],
                answer: 1
            }
        ]
    },

    {
        id: 14,
        level: "Expert",
        title: "HTML Accessibility",
        duration: "30 minutes",
        description: "Build websites that can be used by more people.",

        content: `
            <h2>What is web accessibility?</h2>

            <p>
                Accessibility means designing websites so people with
                different abilities can use them.
            </p>

            <h3>Important accessibility practices</h3>

            <ul>
                <li>Use meaningful alt text for images.</li>
                <li>Connect labels to form inputs.</li>
                <li>Use proper heading order.</li>
                <li>Make links descriptive.</li>
                <li>Use semantic HTML elements.</li>
                <li>Ensure keyboard navigation works.</li>
                <li>Provide captions or transcripts for multimedia where appropriate.</li>
            </ul>

            <h3>Accessible form example</h3>

            <pre><code>&lt;form&gt;
    &lt;label for="email"&gt;Email Address&lt;/label&gt;

    &lt;input
        type="email"
        id="email"
        name="email"
        required
    &gt;

    &lt;button type="submit"&gt;
        Send
    &lt;/button&gt;
&lt;/form&gt;</code></pre>

            <p>
                The label's for attribute matches the input's id.
                This makes the relationship between the label and field clear.
            </p>

            <h3>Real-life example</h3>

            <p>
                A government services website should allow people to navigate
                forms using a keyboard and understand images through alternative text.
            </p>
        `,

        example: `<h1>Contact Our Office</h1>
<form>
    <label for="full-name">Your Name</label>
    <input type="text" id="full-name" required>

    <label for="message">Your Message</label>
    <textarea id="message" required></textarea>

    <button type="submit">Send Message</button>
</form>
<img src="https://picsum.photos/300/150" alt="Office reception area">`,

        realLife: "A public-service website makes its forms usable by visitors who navigate using a keyboard or assistive technology.",

        task: "Create an accessible contact form with correctly connected labels, required fields and a descriptive image.",

        quiz: [
            {
                question: "What is the purpose of alt text?",
                options: [
                    "To describe an image",
                    "To change image size",
                    "To create a link"
                ],
                answer: 0
            }
        ]
    },

    {
        id: 15,
        level: "Expert",
        title: "SVG and Canvas",
        duration: "35 minutes",
        description: "Understand graphics that can be displayed inside HTML.",

        content: `
            <h2>SVG graphics</h2>

            <p>
                SVG stands for Scalable Vector Graphics.
                It allows you to create graphics using XML-based markup.
            </p>

            <pre><code>&lt;svg width="200" height="120"
     xmlns="http://www.w3.org/2000/svg"&gt;

    &lt;circle cx="70" cy="60" r="40"
            fill="green" /&gt;

&lt;/svg&gt;</code></pre>

            <p>
                This creates a green circle. SVG graphics can be scaled
                without losing their sharpness.
            </p>

            <h3>HTML Canvas</h3>

            <p>
                Canvas provides a drawing area that can be controlled
                using JavaScript.
            </p>

            <pre><code>&lt;canvas id="myCanvas"
        width="300"
        height="150"&gt;
&lt;/canvas&gt;

&lt;script&gt;
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "green";
ctx.fillRect(20, 20, 150, 80);
&lt;/script&gt;</code></pre>

            <h3>SVG versus Canvas</h3>

            <p>
                SVG is useful for scalable shapes, icons and diagrams.
                Canvas is useful for dynamic drawings, animations and games.
            </p>

            <h3>Real-life example</h3>

            <p>
                A dashboard may use SVG icons and charts, while a browser game
                may use Canvas to draw moving objects.
            </p>
        `,

        example: `<h2>My SVG Graphic</h2>
<svg width="250" height="140" viewBox="0 0 250 140">
    <rect width="250" height="140" rx="12" fill="#e5f5eb"/>
    <circle cx="80" cy="70" r="40" fill="#16834a"/>
    <rect x="140" y="35" width="70" height="70" fill="#f3b33d"/>
</svg>`,

        realLife: "A business dashboard can use SVG for icons and Canvas for interactive data visualisations.",

        task: "Create an SVG graphic containing a circle and rectangle. Then create a Canvas drawing using JavaScript.",

        quiz: [
            {
                question: "Which technology is useful for scalable vector graphics?",
                options: ["SVG", "Canvas only", "SQL"],
                answer: 0
            }
        ]
    },

    {
        id: 16,
        level: "Expert",
        title: "HTML and JavaScript Integration",
        duration: "35 minutes",
        description: "Connect HTML elements to JavaScript for interactivity.",

        content: `
            <h2>HTML and JavaScript</h2>

            <p>
                HTML creates webpage elements. JavaScript can respond to user
                actions and change those elements.
            </p>

            <h3>Example: Button interaction</h3>

            <pre><code>&lt;h2 id="message"&gt;Welcome&lt;/h2&gt;

&lt;button onclick="changeMessage()"&gt;
    Click Me
&lt;/button&gt;

&lt;script&gt;
function changeMessage() {
    document.getElementById("message").textContent =
        "You clicked the button!";
}
&lt;/script&gt;</code></pre>

            <h3>Understanding the code</h3>

            <ul>
                <li>id identifies the heading.</li>
                <li>onclick responds to a button click.</li>
                <li>function defines reusable JavaScript instructions.</li>
                <li>getElementById finds the heading.</li>
                <li>textContent changes its displayed text.</li>
            </ul>

            <h3>Modern approach</h3>

            <p>
                For larger applications, it is usually better to keep
                JavaScript in a separate file and attach event listeners.
            </p>

            <pre><code>const button = document.querySelector("#myButton");

button.addEventListener("click", function() {
    alert("Welcome to Jans Tech!");
});</code></pre>

            <h3>Real-life example</h3>

            <p>
                An online shop can use JavaScript to update a shopping cart
                when a customer clicks Add to Cart.
            </p>
        `,

        example: `<h2 id="message">Welcome to Jans Tech</h2>
<button id="myButton">Click Me</button>
<script>
document.getElementById("myButton").addEventListener("click", function() {
    document.getElementById("message").textContent =
        "You are learning HTML and JavaScript!";
});
</script>`,

        realLife: "An online shopping website uses JavaScript to respond to clicks and update the shopping cart.",

        task: "Create a webpage with a button that changes a heading when clicked.",

        quiz: [
            {
                question: "Which method selects an element by its ID?",
                options: ["getElementById()", "getClass()", "selectText()"],
                answer: 0
            }
        ]
    },

    {
        id: 17,
        level: "Expert",
        title: "HTML Validation and Best Practices",
        duration: "30 minutes",
        description: "Write clean, reliable and maintainable HTML.",

        content: `
            <h2>HTML validation</h2>

            <p>
                Validation checks whether your HTML follows the relevant
                HTML syntax and standards.
            </p>

            <h3>Good coding practices</h3>

            <ul>
                <li>Always declare the document type.</li>
                <li>Use meaningful page titles.</li>
                <li>Use lowercase element and attribute names.</li>
                <li>Quote attribute values.</li>
                <li>Close elements correctly where required.</li>
                <li>Use semantic HTML.</li>
                <li>Provide image alternative text.</li>
                <li>Keep code properly indented.</li>
                <li>Avoid unnecessary duplicated code.</li>
                <li>Test pages on different screen sizes.</li>
            </ul>

            <h3>Example of clean HTML</h3>

            <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport"
          content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Student Portal&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;main&gt;
        &lt;h1&gt;Student Portal&lt;/h1&gt;
        &lt;p&gt;Welcome to the portal.&lt;/p&gt;
    &lt;/main&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

            <h3>Validation resource</h3>

            <p>
                You can check your HTML using the official W3C Nu HTML Checker.
            </p>

            <p>
                <a href="https://validator.w3.org/nu/" target="_blank"
                   rel="noopener">Read More: HTML Validator</a>
            </p>

            <h3>Real-life example</h3>

            <p>
                Before publishing a university portal, developers should
                validate its HTML and test its forms, links and page structure.
            </p>
        `,

        example: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Clean HTML Example</title>
</head>
<body>
    <main>
        <h1>My Website</h1>
        <p>This is a clean HTML document.</p>
    </main>
</body>
</html>`,

        realLife: "A university checks its website structure, links and forms before making the portal available to students.",

        task: "Create a complete, properly indented HTML page and check it using the W3C validator.",

        quiz: [
            {
                question: "Which service can validate HTML?",
                options: ["W3C Validator", "Calculator", "Paint"],
                answer: 0
            }
        ]
    },

    {
        id: 18,
        level: "Expert",
        title: "Final Project: Build a Complete Website",
        duration: "60 minutes",
        description: "Apply your HTML knowledge in a practical project.",

        content: `
            <h2>Your final HTML project</h2>

            <p>
                You have reached the final lesson. It is time to combine
                the HTML concepts you have learned into a complete website.
            </p>

            <h3>Project: Student Information Portal</h3>

            <p>
                Build a website for a fictional college. The website should
                help students learn about the college and register for courses.
            </p>

            <h3>Required website sections</h3>

            <ol>
                <li>Homepage with a welcome heading.</li>
                <li>Navigation menu.</li>
                <li>About the college section.</li>
                <li>Courses displayed using lists or cards.</li>
                <li>Student registration form.</li>
                <li>Contact information.</li>
                <li>Footer with copyright information.</li>
            </ol>

            <h3>HTML skills to demonstrate</h3>

            <ul>
                <li>Document structure.</li>
                <li>Headings and paragraphs.</li>
                <li>Links and images.</li>
                <li>Lists and tables.</li>
                <li>Forms and input fields.</li>
                <li>Semantic elements.</li>
                <li>Accessibility practices.</li>
            </ul>

            <h3>Suggested project structure</h3>

            <pre><code>student-portal/
│
├── index.html
├── about.html
├── courses.html
├── contact.html
└── images/</code></pre>

            <h3>Real-life application</h3>

            <p>
                This project reflects the structure of a basic college
                information website. In a real system, a backend would be
                needed to process registration data securely.
            </p>

            <h3>Final challenge</h3>

            <p>
                Make your website clear, accessible and easy to navigate.
                Test all links and form fields before presenting it.
            </p>
        `,

        example: `<header>
    <h1>Jans College</h1>
    <nav>
        <a href="#about">About</a>
        <a href="#courses">Courses</a>
        <a href="#register">Register</a>
    </nav>
</header>

<main>
    <section id="about">
        <h2>About Us</h2>
        <p>Welcome to Jans College.</p>
    </section>

    <section id="courses">
        <h2>Our Courses</h2>
        <ul>
            <li>Computer Science</li>
            <li>Business Management</li>
            <li>Information Technology</li>
        </ul>
    </section>

    <section id="register">
        <h2>Student Registration</h2>
        <form>
            <label for="name">Full Name</label>
            <input id="name" required>
            <button type="submit">Register</button>
        </form>
    </section>
</main>

<footer>
    <p>Copyright 2026 Jans College</p>
</footer>`,

        realLife: "A college information portal brings together course information, student registration and contact details.",

        task: "Build and submit a complete student information portal using the requirements in this lesson.",

        quiz: [
            {
                question: "Which element contains the main page content?",
                options: ["main", "title", "meta"],
                answer: 0
            },
            {
                question: "What is commonly needed to process and store registration data securely?",
                options: ["Only HTML", "A backend application", "A heading"],
                answer: 1
            }
        ]
    }

];