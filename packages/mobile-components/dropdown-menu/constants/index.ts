import { InjectionKey } from 'vue';
import type { DropdownMenuControl, DropdownMenuState } from '../context';
import type { TdDropdownMenuProps } from '../type';

export const dropdownMenuPropsInjectionKey: InjectionKey<TdDropdownMenuProps> = Symbol('DropdownMenuPropsProvide');

export const dropdownMenuStateInjectionKey: InjectionKey<DropdownMenuState> = Symbol('DropdownMenuStateProvide');

export const dropdownMenuControlInjectionKey: InjectionKey<DropdownMenuControl> = Symbol('DropdownMenuControlProvide');
