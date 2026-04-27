import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { useEffect, useState, useRef } from 'react';
import clsx from 'clsx';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

type ArticleParamsFormProps = {
	articleState: ArticleStateType;
	onApply: (newState: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
	articleState,
	onApply,
}: ArticleParamsFormProps) => {
	const [formArticleSettings, setFormArticleSettings] = useState(articleState);
	const [isParamPanelOpen, setIsParamPanelOpen] = useState(false);

	const asideRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!isParamPanelOpen) return;
		const handleClick = (e: MouseEvent) => {
			if (asideRef.current && !asideRef.current.contains(e.target as Node)) {
				setIsParamPanelOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClick);

		return () => {
			document.removeEventListener('mousedown', handleClick);
		};
	}, [isParamPanelOpen]);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		onApply(formArticleSettings);
	};

	const handleReset = () => {
		setFormArticleSettings(defaultArticleState);
		onApply(defaultArticleState);
	};

	return (
		<>
			<ArrowButton
				isOpen={isParamPanelOpen}
				onClick={() => setIsParamPanelOpen((prev) => !prev)}
			/>
			<aside
				className={clsx(styles.container, {
					[styles.container_open]: isParamPanelOpen,
				})}
				ref={asideRef}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<h2 className={styles.title}>Задайте параметры</h2>
					<Select
						title='Шрифт'
						selected={formArticleSettings.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(option) => {
							setFormArticleSettings({
								...formArticleSettings,
								fontFamilyOption: option,
							});
						}}
					/>
					<RadioGroup
						title='Размер шрифта'
						name='fontSize'
						selected={formArticleSettings.fontSizeOption}
						options={fontSizeOptions}
						onChange={(option) => {
							setFormArticleSettings({
								...formArticleSettings,
								fontSizeOption: option,
							});
						}}
					/>
					<Select
						title='Цвет шрифта'
						selected={formArticleSettings.fontColor}
						options={fontColors}
						onChange={(option) => {
							setFormArticleSettings({
								...formArticleSettings,
								fontColor: option,
							});
						}}
					/>
					<Separator />
					<Select
						title='Цвет фона'
						selected={formArticleSettings.backgroundColor}
						options={backgroundColors}
						onChange={(option) => {
							setFormArticleSettings({
								...formArticleSettings,
								backgroundColor: option,
							});
						}}
					/>
					<Select
						title='Ширина контента'
						selected={formArticleSettings.contentWidth}
						options={contentWidthArr}
						onChange={(option) => {
							setFormArticleSettings({
								...formArticleSettings,
								contentWidth: option,
							});
						}}
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
