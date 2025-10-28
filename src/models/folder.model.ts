import {
  nonEmpty, object, pipe, regex, string,
  type InferInput,
} from 'valibot';

export const folderSchema = pipe(
  object({
    folderName: pipe(
      string(),
      nonEmpty('Please enter the folder name.'),
      regex(
        /^[a-zA-Z0-9_-]+$/,
        'The name can only contain letters, numbers, hyphens (-), and underscores (_).',
      ),
    ),
  }),
);

export type Folder = InferInput<typeof folderSchema>
