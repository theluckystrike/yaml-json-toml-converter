import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type DataFormatConverterPlugin from './main';
import { helloSettingItems } from './hello/settings';

export class ConverterSettingTab extends PluginSettingTab {
	constructor(app: ConstructorParameters<typeof PluginSettingTab>[0], readonly converter: DataFormatConverterPlugin) { super(app, converter); }
	getSettingDefinitions(): SettingDefinitionItem[] {
		// The product rows, then the "More from NoteMods" card (packages/hello).
		return [...this.productSettingDefinitions(), ...helloSettingItems()];
	}

	productSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{ name: 'Conversion', desc: 'Select the source and target formats in the preview. Comments and YAML scalar styles will not be retained.' },
			{
				name: 'Pro catalog value',
				visible: () => !this.converter.pro || proNoticeKind(this.converter.pro) === 'pitch',
				render: (setting: Setting) => {
					setting.settingEl.empty();
					renderProValueCard(setting.settingEl, {
						pluginId: 'yaml-json-toml-converter',
						surface: 'settings',
						detail: PRO_UI.proSummary,
						proFeatures: [
							'Validate selected JSON against local Draft-07 JSON Schema files with JSON Pointer error paths',
							'Batch-convert chosen YAML, JSON, and TOML code blocks from one note into new vault files',
							'Preview all generated file paths and converted contents before writing any files',
						],
					});
				},
			},
			...(this.converter.pro ? sponsorsSettingItems(this.converter.pro, PRO_UI) : []),
		];
	}
}
