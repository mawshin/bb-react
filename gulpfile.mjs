import gulp from 'gulp';
import nodemon from 'nodemon';
import livereload from 'gulp-livereload';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import autoprefixer from 'gulp-autoprefixer';
import open from 'open';

const sass = gulpSass(dartSass);

export function styles() {
  return gulp.src('./source/css/**/*.scss')
    .pipe(sass({ loadPaths: [process.cwd()] }).on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(gulp.dest('./public/css'))
    .pipe(livereload());
}

export function watch() {
  gulp.watch('./source/css/**/*.scss', styles);
}

export async function app() {
  await open('http://localhost:3000/dashboard');
}

export function develop(done) {
  livereload.listen();
  nodemon({
    script: 'bin/www',
    ext: 'js ejs coffee',
    stdout: false
  }).on('quit', () => {
    done();
    process.exit();
  }).on('readable', function () {
    this.stdout.on('data', (chunk) => {
      if (/^Express server listening on port/.test(chunk)) {
        livereload.changed(process.cwd());
      }
    });
    this.stdout.pipe(process.stdout);
    this.stderr.pipe(process.stderr);
  });
}

export { styles as sass };
export default gulp.series(styles, gulp.parallel(app, develop, watch));
