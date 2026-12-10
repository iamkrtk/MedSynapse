import {resourcesBySubject} from './core.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
test('filters catalog',()=>assert.deepEqual(resourcesBySubject([{subject:'Anatomy'},{subject:'Medicine'}],'Anatomy'),[{subject:'Anatomy'}]));
