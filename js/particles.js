particlesJS("particles-js",{

    particles:{

        number:{
            value:80
        },

        color:{
            value:"#00d4ff"
        },

        shape:{
            type:"circle"
        },

        opacity:{
            value:0.4
        },

        size:{
            value:3
        },

        line_linked:{
            enable:true,
            distance:150,
            color:"#00d4ff",
            opacity:0.25,
            width:1
        },

        move:{
            enable:true,
            speed:2
        }

    },

    interactivity:{

        events:{

            onhover:{
                enable:true,
                mode:"grab"
            },

            onclick:{
                enable:true,
                mode:"push"
            }

        },

        modes:{

            grab:{
                distance:180
            },

            push:{
                particles_nb:4
            }

        }

    },

    retina_detect:true

});