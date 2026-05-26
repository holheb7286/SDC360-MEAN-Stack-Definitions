exports.render =
function (req, res) {

    const definitions = [
        {
            name: 'MongoDB',
            definition: 'MongoDB is a NoSQL database system used to store application data efficiently.'
        },
        {
            name: 'Express',
            definition: 'Express is a web framework for Node.js used to build web applications.'
        },
        {
            name: 'Angular',
            definition: 'Angular is a front-end framework used to create dynamic user interfaces.'
        },
        {
            name: 'Node.js',
            definition: 'Node.js is a runtime environment that executes JavaScript outside the browser.'
        }
    ];

    res.render('index', {
        myName: 'Holly Hebert',
        title: 'The MEAN Stack',
        definitions: definitions
    });
};