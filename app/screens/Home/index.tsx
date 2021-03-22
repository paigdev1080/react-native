import React from 'react'
import { State } from 'react-powerplug'

import noop from 'lodash/noop'

import {
  autoAppearanceIcon,
  darkAppearanceIcon,
  lightAppearanceIcon,
  plusIcon,
} from 'assets/images'

import { showInfo } from 'services/toast'

import { EyeButton, Storybook, StorybookStory, StorybookUseCase } from 'components/blocks'
import { Button, Icon, Link, Row, Tabs, Text, TextInput } from 'components/ui'

function HomeScreen() {
  const handleButtonPress = () => {
    showInfo({ title: 'Button pressed', message: 'Keep it up;)' })
  }

  const handleLinkPress = () => {
    showInfo({ title: 'Link pressed', message: 'Keep it up;)' })
  }

  return (
    <Storybook>
      <StorybookStory title="Text">
        <StorybookUseCase title="Size">
          <Text fontSize={0}>Lorem Ipsum</Text>
          <Text fontSize={1}>Lorem Ipsum</Text>
          <Text fontSize={2}>Lorem Ipsum</Text>
          <Text fontSize={3}>Lorem Ipsum</Text>
        </StorybookUseCase>

        <StorybookUseCase title="Color">
          <Text color="textPrimary">Lorem Ipsum</Text>
          <Text color="textSecondary">Lorem Ipsum</Text>
          <Text color="textNeutral">Lorem Ipsum</Text>
        </StorybookUseCase>

        <StorybookUseCase title="Weight">
          <Text light>Light</Text>
          <Text>Regular</Text>
          <Text bold>Bold</Text>
        </StorybookUseCase>
      </StorybookStory>

      <StorybookStory title="Link">
        <StorybookUseCase title="Variant">
          <Link mb={3} title="Title" onPress={handleLinkPress} />
          <Link title="Title" neutral onPress={handleLinkPress} />
        </StorybookUseCase>

        <StorybookUseCase title="Icon">
          <Link
            leftIcon={({ tintColor }) => <Icon glyph={plusIcon} size={10} tintColor={tintColor} />}
            mb={3}
            title="Title"
            onPress={handleLinkPress}
          />

          <Link
            rightIcon={({ tintColor }) => <Icon glyph={plusIcon} size={10} tintColor={tintColor} />}
            title="Title"
            neutral
            onPress={handleLinkPress}
          />
        </StorybookUseCase>

        <StorybookUseCase title="Disabled">
          <Link title="Title" disabled onPress={handleLinkPress} />
        </StorybookUseCase>
      </StorybookStory>

      <StorybookStory title="Button">
        <StorybookUseCase title="Title">
          <Button mb={3} title="Title" onPress={handleButtonPress} />
          <Button title="Title" small onPress={handleButtonPress} />
        </StorybookUseCase>

        <StorybookUseCase title="Icon">
          <Button
            icon={({ tintColor }) => <Icon glyph={plusIcon} size={18} tintColor={tintColor} />}
            mb={3}
            onPress={handleButtonPress}
          />

          <Button
            icon={({ tintColor }) => <Icon glyph={plusIcon} size={18} tintColor={tintColor} />}
            small
            onPress={handleButtonPress}
          />
        </StorybookUseCase>

        <StorybookUseCase title="Circle">
          <Button
            icon={({ tintColor }) => <Icon glyph={plusIcon} size={18} tintColor={tintColor} />}
            mb={3}
            circle
            onPress={handleButtonPress}
          />

          <Button
            icon={({ tintColor }) => <Icon glyph={plusIcon} size={18} tintColor={tintColor} />}
            circle
            small
            onPress={handleButtonPress}
          />
        </StorybookUseCase>

        <StorybookUseCase title="Disabled">
          <Button title="Title" disabled onPress={handleButtonPress} />
        </StorybookUseCase>

        <StorybookUseCase title="Loading">
          <Button mb={3} title="Title" loading stretch onPress={handleButtonPress} />

          <Button
            icon={({ tintColor }) => <Icon glyph={plusIcon} size={18} tintColor={tintColor} />}
            loading
            onPress={handleButtonPress}
          />
        </StorybookUseCase>

        <StorybookUseCase title="Outline">
          <Button mb={3} title="Title" outline stretch onPress={handleButtonPress} />

          <Button
            icon={({ tintColor }) => <Icon glyph={plusIcon} size={18} tintColor={tintColor} />}
            outline
            onPress={handleButtonPress}
          />
        </StorybookUseCase>
      </StorybookStory>

      <StorybookStory title="Tabs">
        <StorybookUseCase title="Default">
          <State initial={{ value: '1' }}>
            {({ state, setState }) => (
              <Row>
                <Tabs
                  activeId={state.value}
                  tabs={[
                    { id: '1', label: 'First' },
                    { id: '2', label: 'Second' },
                    { id: '3', label: 'Third' },
                  ]}
                  onChangeTab={(tab) => setState({ value: tab })}
                />
              </Row>
            )}
          </State>
        </StorybookUseCase>

        <StorybookUseCase title="Icons">
          <State initial={{ value: '1' }}>
            {({ state, setState }) => (
              <Row>
                <Tabs
                  activeId={state.value}
                  tabs={[
                    {
                      id: '1',
                      label: 'First',
                      iconGlyph: autoAppearanceIcon,
                      iconProps: {
                        size: 18,
                      },
                    },
                    {
                      id: '2',
                      label: 'Second',
                      iconGlyph: darkAppearanceIcon,
                      iconProps: {
                        size: 16,
                      },
                    },
                    {
                      id: '3',
                      label: 'Third',
                      iconGlyph: lightAppearanceIcon,
                      iconProps: {
                        size: 18,
                      },
                    },
                  ]}
                  onChangeTab={(tab) => setState({ value: tab })}
                />
              </Row>
            )}
          </State>
        </StorybookUseCase>

        <StorybookUseCase title="Stretch">
          <State initial={{ value: '1' }}>
            {({ state, setState }) => (
              <Row>
                <Tabs
                  activeId={state.value}
                  tabs={[
                    { id: '1', label: 'First' },
                    { id: '2', label: 'Second' },
                    { id: '3', label: 'Third' },
                  ]}
                  stretch
                  onChangeTab={(tab) => setState({ value: tab })}
                />
              </Row>
            )}
          </State>
        </StorybookUseCase>
      </StorybookStory>

      <StorybookStory title="Text input">
        <StorybookUseCase title="Default">
          <State initial={{ value: '' }}>
            {({ state, setState }) => (
              <TextInput
                label="Label"
                value={state.value}
                onChange={(value) => setState({ value })}
              />
            )}
          </State>
        </StorybookUseCase>

        <StorybookUseCase title="Value">
          <State initial={{ value: 'Input value' }}>
            {({ state, setState }) => (
              <TextInput
                label="Label"
                value={state.value}
                onChange={(value) => setState({ value })}
              />
            )}
          </State>
        </StorybookUseCase>

        <StorybookUseCase title="Disabled">
          <State initial={{ value: 'Input value' }}>
            {({ state, setState }) => (
              <TextInput
                label="Label"
                value={state.value}
                disabled
                onChange={(value) => setState({ value })}
              />
            )}
          </State>
        </StorybookUseCase>

        <StorybookUseCase title="Error">
          <State initial={{ value: 'Input value' }}>
            {({ state, setState }) => (
              <TextInput
                error="Field error"
                label="Label"
                value={state.value}
                onChange={(value) => setState({ value })}
              />
            )}
          </State>
        </StorybookUseCase>

        <StorybookUseCase title="Error hidden">
          <State initial={{ value: 'Input value' }}>
            {({ state, setState }) => (
              <TextInput
                error="Field error"
                label="Label"
                value={state.value}
                errorHidden
                onChange={(value) => setState({ value })}
              />
            )}
          </State>
        </StorybookUseCase>

        <StorybookUseCase title="Accessory">
          <State initial={{ value: 'Input value' }}>
            {({ state, setState }) => (
              <>
                <TextInput
                  label="Label"
                  leftAccessory={() => <EyeButton active={false} onPress={noop} />}
                  mb={3}
                  value={state.value}
                  onChange={(value) => setState({ value })}
                />

                <TextInput
                  label="Label"
                  rightAccessory={() => <EyeButton active={false} onPress={noop} />}
                  value={state.value}
                  onChange={(value) => setState({ value })}
                />
              </>
            )}
          </State>
        </StorybookUseCase>

        <StorybookUseCase title="Siblings">
          <State initial={{ value: 'Input value' }}>
            {({ state, setState }) => (
              <>
                <TextInput
                  label="Label"
                  value={state.value}
                  siblingBelow
                  onChange={(value) => setState({ value })}
                />

                <TextInput
                  label="Label"
                  value={state.value}
                  siblingAbove
                  onChange={(value) => setState({ value })}
                />
              </>
            )}
          </State>
        </StorybookUseCase>
      </StorybookStory>
    </Storybook>
  )
}

export default HomeScreen
