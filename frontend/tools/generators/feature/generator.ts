import { Tree, formatFiles, names, updateJson } from '@nx/devkit';
import { libraryGenerator } from '@nx/react';

export interface FeatureSchema {
  name: string;
}

export default async function featureGenerator(
  tree: Tree,
  schema: FeatureSchema,
) {
  const featureName = names(schema.name).fileName;
  const featureRoot = `libs/features/${featureName}`;

  await libraryGenerator(tree, {
    name: featureName,
    directory: featureRoot,
    style: 'css',
    unitTestRunner: 'vitest',
    linter: 'eslint',
  });

  const packageJsonPath = `${featureRoot}/package.json`;
  if (tree.exists(packageJsonPath)) {
    const raw = tree.read(packageJsonPath, 'utf-8');
    if (raw) {
      const parsed = JSON.parse(raw) as {
        nx?: { name?: string; tags?: string[] };
      };
      parsed.nx = parsed.nx ?? {};
      parsed.nx.name = parsed.nx.name ?? featureName;
      parsed.nx.tags = ['type:feature'];
      tree.write(packageJsonPath, `${JSON.stringify(parsed, null, 2)}\n`);
    }
  }

  updateJson(tree, 'nx.json', (json) => {
    json.projects ??= {};
    json.projects[featureName] = {
      tags: ['type:feature'],
    };
    return json;
  });

  const featureComponentPath = `${featureRoot}/src/lib/${featureName}.tsx`;
  if (tree.exists(featureComponentPath)) {
    tree.write(
      featureComponentPath,
      `export function ${names(schema.name).className}Feature() {\n  return (\n    <section className=\"rounded-2xl border border-white/10 bg-slate-900/60 p-6 text-slate-100\">\n      <h3 className=\"text-lg font-semibold\">${names(schema.name).className} Feature</h3>\n      <p className=\"mt-2 text-sm text-slate-300\">Feature module scaffolded by the workspace generator.</p>\n    </section>\n  );\n}\n`,
    );
  }

  await formatFiles(tree);
}
