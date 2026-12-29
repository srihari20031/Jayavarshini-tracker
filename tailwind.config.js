// Only needed to rebuild styles.css (see README.md)
module.exports = Object.assign({ content: ['./index.html'] }, {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        serif: ['Fraunces', 'Georgia', 'serif'],
                    },
                    colors: {
                        parchment: '#FAF6F0',
                        cream: '#FFFDF9',
                        sage: {
                            50: '#F2F6F3',
                            100: '#E2ECE5',
                            200: '#C5DACB',
                            400: '#8AB097',
                            500: '#6B9379',
                            600: '#52755E',
                        },
                        rose: {
                            100: '#F8ECE8',
                            200: '#EED4CB',
                            300: '#DEB5A7',
                            400: '#C98F7C',
                            500: '#B5735F',
                        },
                        lavender: {
                            100: '#F1EEF6',
                            200: '#DFD8EB',
                            300: '#C4B7DA',
                            400: '#9E8EC0',
                            500: '#7D6BA3',
                        },
                        charcoal: '#2E2A27',
                        warmgray: '#6E665E',
                    }
                }
            }
        });
