module.exports = function (grunt) {
grunt.initConfig({
// COMPILAR LESS (ou copiar CSS se der problema)
less: {
    development: {
    files: {
        "dist/css/style.css": "src/less/style.less",
    },
    },
},

uglify: {
    my_target: {
    files: {
        "dist/js/main.min.js": "src/js/main.js",
    },
    },
},

watch: {
    less: {
    files: ["src/less/**/*.less"],
    tasks: ["less"],
    },
    js: {
    files: ["src/js/**/*.js"],
    tasks: ["uglify"],
    },
},
});


grunt.loadNpmTasks("grunt-contrib-less");
grunt.loadNpmTasks("grunt-contrib-uglify");
grunt.loadNpmTasks("grunt-contrib-watch");

grunt.registerTask("default", ["less", "uglify"]);
grunt.registerTask("dev", ["watch"]);
};
