export default {
	parserPreset: {
		parserOpts: {
			headerPattern: /^(\w+)(?:\(([^)]+)\))?: (?:\[((?:[^\]]+))\] )?(.+)$/,
			headerCorrespondence: ['type', 'scope', 'ticket', 'subject'],
		},
	},
	plugins: [
		{
			rules: {
				'header-max-length': ({ header }) => [
					header.length <= 100,
					'Máx 100 chars',
				],
				'type-enum': ({ type }) => [
					type &&
						[
							'feat',
							'fix',
							'docs',
							'style',
							'refactor',
							'test',
							'chore',
							'perf',
							'ci',
							'build',
						].includes(type),
					'Tipo inválido',
				],
			},
		},
	],
	rules: {
		'header-max-length': [2, 'always', 100],
		'type-empty': [2, 'never'],
		'subject-empty': [2, 'never'],
		'subject-full-stop': [2, 'never', '.'],
	},
};
