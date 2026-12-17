import type {AppConfigInput} from '@imdeepmind/ross';

/**
 * Per-route policy.
 *
 * Generated routes write and scope the owner from `[[userId]]` via body/query
 * SSP; clients never send `user_id`.
 */
export const apis: NonNullable<AppConfigInput['apis']> = {
  'model.v1.todo_folders.unknown.insert': {
    serverSideParams: [{type: 'body', name: 'user_id', value: '[[userId]]'}],
  },
  'model.v1.todo_todos.unknown.insert': {
    serverSideParams: [{type: 'body', name: 'user_id', value: '[[userId]]'}],
  },
  'model.v1.todo_tags.unknown.insert': {
    serverSideParams: [{type: 'body', name: 'user_id', value: '[[userId]]'}],
  },
  'model.v1.todo_todo_tags.unknown.insert': {
    serverSideParams: [{type: 'body', name: 'user_id', value: '[[userId]]'}],
  },
  'model.v1.todo_folders.unknown.getAll': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todos.unknown.getAll': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_tags.unknown.getAll': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todo_tags.unknown.getAll': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_folders.name.search': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todos.title.search': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_tags.name.search': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_folders.id.index': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todos.id.index': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_tags.id.index': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todo_tags.id.index': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_folders.id.edit': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
      {type: 'body', name: 'user_id', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_folders.name.edit': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
      {type: 'body', name: 'user_id', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todos.id.edit': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
      {type: 'body', name: 'user_id', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_tags.id.edit': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
      {type: 'body', name: 'user_id', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_tags.name.edit': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
      {type: 'body', name: 'user_id', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todo_tags.id.edit': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
      {type: 'body', name: 'user_id', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todos.id.delete': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todos.folder_id.delete': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_folders.id.delete': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
      {type: 'query', name: 'is_default_eq', value: false},
    ],
  },
  'model.v1.todo_tags.id.delete': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
  'model.v1.todo_todo_tags.id.delete': {
    serverSideParams: [
      {type: 'query', name: 'user_id_eq', value: '[[userId]]'},
    ],
  },
};
