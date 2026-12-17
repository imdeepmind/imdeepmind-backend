import type {AppConfigInput} from '@imdeepmind/ross';

type ModelsConfig = NonNullable<NonNullable<AppConfigInput['data']>['models']>;

/**
 * Data models exposed by the API.
 *
 * The `users` model is managed automatically by ROSS Better Auth (`id` is a
 * string). All user-owned tables reference `users.id` via `user_id`.
 */
export const models: ModelsConfig = {
  todo_folders: {
    timestamps: true,
    fields: {
      id: {
        type: 'integer',
        primaryKey: true,
        autoIncrement: true,
        apis: ['edit', 'delete'],
        query: ['eq'],
      },
      user_id: {
        type: 'string',
        nullable: false,
        query: ['eq'],
      },
      name: {
        type: 'string',
        nullable: false,
        apis: ['search', 'edit'],
        query: ['eq', 'sort'],
      },
      is_default: {
        type: 'boolean',
        nullable: false,
        default: false,
        query: ['eq'],
      },
    },
    indexes: {
      idx_todo_folders_user_name: {
        fields: ['user_id', 'name'],
        unique: true,
      },
    },
    relations: {
      user: {
        type: 'belongsTo',
        model: 'users',
        localField: 'user_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
    },
  },
  todo_todos: {
    timestamps: true,
    fields: {
      id: {
        type: 'integer',
        primaryKey: true,
        autoIncrement: true,
        apis: ['edit', 'delete'],
        query: ['eq', 'sort'],
      },
      user_id: {
        type: 'string',
        nullable: false,
        query: ['eq'],
      },
      folder_id: {
        type: 'integer',
        nullable: false,
        apis: ['delete'],
        query: ['eq'],
      },
      title: {
        type: 'string',
        nullable: false,
        apis: ['search'],
      },
      completed: {
        type: 'boolean',
        nullable: false,
        default: false,
        query: ['eq', 'ne'],
      },
    },
    indexes: {
      idx_todo_todos_user_folder: {
        fields: ['user_id', 'folder_id'],
      },
      idx_todo_todos_user_done: {
        fields: ['user_id', 'completed'],
      },
    },
    relations: {
      user: {
        type: 'belongsTo',
        model: 'users',
        localField: 'user_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
      folder: {
        type: 'belongsTo',
        model: 'todo_folders',
        localField: 'folder_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
    },
  },
  todo_tags: {
    timestamps: true,
    fields: {
      id: {
        type: 'integer',
        primaryKey: true,
        autoIncrement: true,
        apis: ['edit', 'delete'],
        query: ['eq'],
      },
      user_id: {
        type: 'string',
        nullable: false,
        query: ['eq'],
      },
      name: {
        type: 'string',
        nullable: false,
        apis: ['search', 'edit'],
        query: ['eq', 'sort'],
      },
    },
    indexes: {
      idx_todo_tags_user_name: {
        fields: ['user_id', 'name'],
        unique: true,
      },
    },
    relations: {
      user: {
        type: 'belongsTo',
        model: 'users',
        localField: 'user_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
    },
  },
  todo_todo_tags: {
    timestamps: true,
    fields: {
      id: {
        type: 'integer',
        primaryKey: true,
        autoIncrement: true,
        apis: ['edit', 'delete'],
        query: ['eq'],
      },
      user_id: {
        type: 'string',
        nullable: false,
        query: ['eq'],
      },
      todo_id: {
        type: 'integer',
        nullable: false,
        query: ['eq'],
      },
      tag_id: {
        type: 'integer',
        nullable: false,
        query: ['eq', 'in'],
      },
    },
    indexes: {
      idx_todo_todo_tags_unique: {
        fields: ['user_id', 'todo_id', 'tag_id'],
        unique: true,
      },
    },
    relations: {
      user: {
        type: 'belongsTo',
        model: 'users',
        localField: 'user_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
      todo: {
        type: 'belongsTo',
        model: 'todo_todos',
        localField: 'todo_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
      tag: {
        type: 'belongsTo',
        model: 'todo_tags',
        localField: 'tag_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
    },
  },
  home_lab_ping_urls: {
    timestamps: true,
    fields: {
      id: {
        type: 'integer',
        primaryKey: true,
        autoIncrement: true,
        apis: ['edit', 'delete'],
        query: ['eq', 'sort'],
      },
      user_id: {
        type: 'string',
        nullable: false,
        query: ['eq'],
      },
      name: {
        type: 'string',
        nullable: false,
        apis: ['search'],
        query: ['eq', 'sort'],
      },
      url: {
        type: 'string',
        nullable: false,
      },
      sort_order: {
        type: 'integer',
        nullable: false,
        default: 0,
        query: ['eq', 'sort'],
      },
    },
    indexes: {
      idx_home_lab_ping_urls_user_sort: {
        fields: ['user_id', 'sort_order'],
      },
    },
    relations: {
      user: {
        type: 'belongsTo',
        model: 'users',
        localField: 'user_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
    },
  },
  home_lab_card_links: {
    timestamps: true,
    fields: {
      id: {
        type: 'integer',
        primaryKey: true,
        autoIncrement: true,
        apis: ['edit', 'delete'],
        query: ['eq', 'sort'],
      },
      user_id: {
        type: 'string',
        nullable: false,
        query: ['eq'],
      },
      name: {
        type: 'string',
        nullable: false,
        apis: ['search'],
        query: ['eq', 'sort'],
      },
      url: {
        type: 'string',
        nullable: false,
      },
      description: {
        type: 'string',
        nullable: false,
        default: '',
      },
      icon_bg: {
        type: 'string',
        nullable: true,
      },
      icon_text: {
        type: 'string',
        nullable: true,
      },
      sort_order: {
        type: 'integer',
        nullable: false,
        default: 0,
        query: ['eq', 'sort'],
      },
    },
    indexes: {
      idx_home_lab_card_links_user_sort: {
        fields: ['user_id', 'sort_order'],
      },
    },
    relations: {
      user: {
        type: 'belongsTo',
        model: 'users',
        localField: 'user_id',
        foreignField: 'id',
        onDelete: 'cascade',
        onUpdate: 'cascade',
      },
    },
  },
};
