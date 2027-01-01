'use strict';
// Where things are kept. A place like Render throws the files of a program away with every update, except those on a disk one has added. Such a disk is found here by itself when it hangs at /var/data.
const fs = require('fs'), path = require('path'); const can = d => { try { fs.mkdirSync(d, { recursive: true }); const f = path.join(d, '.can'); fs.writeFileSync(f, '1'); fs.unlinkSync(f); return true; } catch (e) { return false; } };
const mounted = () => { try { return fs.statSync('/var/data').isDirectory() && fs.statSync('/var/data').dev !== fs.statSync('/').dev && can('/var/data'); } catch (e) { return false; } };
const DIR = process.env.DATA_DIR || (mounted() ? '/var/data' : path.join(__dirname, '..', 'data')); exports.DIR = DIR;
// does it outlive an update? On one's own machine yes; on Render only with a disk
exports.kept = !!process.env.DATA_DIR || DIR === '/var/data' || !process.env.RENDER; exports.can = can;
