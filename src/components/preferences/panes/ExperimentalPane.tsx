import React from 'react'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { usePreferences, useSavePreferences } from '@/services/preferences'
import { modelOptions, type ClaudeModel } from '@/types/preferences'
import { Input } from '@/components/ui/input'

const SettingsSection: React.FC<{
  title: string
  children: React.ReactNode
}> = ({ title, children }) => (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-medium text-foreground">{title}</h3>
      <Separator className="mt-2" />
    </div>
    {children}
  </div>
)

const InlineField: React.FC<{
  label: string
  description?: React.ReactNode
  children: React.ReactNode
}> = ({ label, description, children }) => (
  <div className="flex items-center gap-4">
    <div className="w-96 shrink-0 space-y-0.5">
      <Label className="text-sm text-foreground">{label}</Label>
      {description && (
        <div className="text-xs text-muted-foreground">{description}</div>
      )}
    </div>
    {children}
  </div>
)

export const ExperimentalPane: React.FC = () => {
  const { data: preferences } = usePreferences()
  const savePreferences = useSavePreferences()

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-4">
        <p className="text-sm text-muted-foreground">
          These features are experimental and may change or be removed in future
          versions. Use at your own risk.
        </p>
      </div>

      <SettingsSection title="AI Behavior">
        <div className="space-y-4">
          <InlineField
            label="Parallel execution prompting"
            description="Add system prompt encouraging sub-agent parallelization for faster task execution"
          >
            <Switch
              checked={preferences?.parallel_execution_prompt_enabled ?? false}
              onCheckedChange={checked => {
                if (preferences) {
                  savePreferences.mutate({
                    ...preferences,
                    parallel_execution_prompt_enabled: checked,
                  })
                }
              }}
            />
          </InlineField>

          <InlineField
            label="Session recap"
            description="Show AI-generated summary when returning to unfocused sessions"
          >
            <Switch
              checked={preferences?.session_recap_enabled ?? false}
              onCheckedChange={checked => {
                if (preferences) {
                  savePreferences.mutate({
                    ...preferences,
                    session_recap_enabled: checked,
                  })
                }
              }}
            />
          </InlineField>

          {preferences?.session_recap_enabled && (
            <InlineField
              label="Recap model"
              description="Claude model for generating session summaries"
            >
              <Select
                value={preferences?.session_recap_model ?? 'haiku'}
                onValueChange={(value: ClaudeModel) => {
                  if (preferences) {
                    savePreferences.mutate({
                      ...preferences,
                      session_recap_model: value,
                    })
                  }
                }}
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {modelOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InlineField>
          )}
        </div>
      </SettingsSection>

      <SettingsSection title="Developer Tools">
        <InlineField
          label="Debug mode"
          description="Show session debug panel with file paths, run logs, and token usage"
        >
          <Switch
            checked={preferences?.debug_mode_enabled ?? false}
            onCheckedChange={checked => {
              if (preferences) {
                savePreferences.mutate({
                  ...preferences,
                  debug_mode_enabled: checked,
                })
              }
            }}
          />
        </InlineField>
      </SettingsSection>

      <SettingsSection title="Custom API Configuration">
        <div className="space-y-4">
          <InlineField
            label="Enable custom API"
            description="Override default API settings (for OpenRouter, proxies, or custom endpoints)"
          >
            <Switch
              checked={preferences?.custom_api_enabled ?? false}
              onCheckedChange={checked => {
                if (preferences) {
                  savePreferences.mutate({
                    ...preferences,
                    custom_api_enabled: checked,
                  })
                }
              }}
            />
          </InlineField>

          {preferences?.custom_api_enabled && (
            <>
              <InlineField
                label="Base URL"
                description="ANTHROPIC_BASE_URL — e.g. https://openrouter.ai/api"
              >
                <Input
                  className="w-64"
                  placeholder="https://openrouter.ai/api"
                  value={preferences?.anthropic_base_url ?? ''}
                  onChange={e => {
                    if (preferences) {
                      savePreferences.mutate({
                        ...preferences,
                        anthropic_base_url: e.target.value || null,
                      })
                    }
                  }}
                />
              </InlineField>

              <InlineField
                label="Auth Token"
                description="ANTHROPIC_AUTH_TOKEN — sent as Authorization: Bearer"
              >
                <Input
                  type="password"
                  className="w-64"
                  placeholder="sk-or-v1-..."
                  value={preferences?.anthropic_auth_token ?? ''}
                  onChange={e => {
                    if (preferences) {
                      savePreferences.mutate({
                        ...preferences,
                        anthropic_auth_token: e.target.value || null,
                      })
                    }
                  }}
                />
              </InlineField>

              <InlineField
                label="API Key"
                description="ANTHROPIC_API_KEY — leave empty for token-based auth"
              >
                <Input
                  type="password"
                  className="w-64"
                  placeholder="(empty for OpenRouter)"
                  value={preferences?.anthropic_api_key ?? ''}
                  onChange={e => {
                    if (preferences) {
                      savePreferences.mutate({
                        ...preferences,
                        anthropic_api_key: e.target.value || null,
                      })
                    }
                  }}
                />
              </InlineField>

              <InlineField
                label="Model"
                description="ANTHROPIC_MODEL — e.g. anthropic/claude-sonnet-4.5"
              >
                <Input
                  className="w-64"
                  placeholder="anthropic/claude-sonnet-4.5"
                  value={preferences?.anthropic_model ?? ''}
                  onChange={e => {
                    if (preferences) {
                      savePreferences.mutate({
                        ...preferences,
                        anthropic_model: e.target.value || null,
                      })
                    }
                  }}
                />
              </InlineField>

              <InlineField
                label="Haiku Model"
                description="ANTHROPIC_DEFAULT_HAIKU_MODEL — for background tasks"
              >
                <Input
                  className="w-64"
                  placeholder="e.g. @preset/glm4-7-cerebras"
                  value={preferences?.anthropic_default_haiku_model ?? ''}
                  onChange={e => {
                    if (preferences) {
                      savePreferences.mutate({
                        ...preferences,
                        anthropic_default_haiku_model: e.target.value || null,
                      })
                    }
                  }}
                />
              </InlineField>

              <InlineField
                label="Opus Model"
                description="ANTHROPIC_DEFAULT_OPUS_MODEL — for opus or opusplan in Plan Mode"
              >
                <Input
                  className="w-64"
                  placeholder="e.g. anthropic/claude-opus-4"
                  value={preferences?.anthropic_default_opus_model ?? ''}
                  onChange={e => {
                    if (preferences) {
                      savePreferences.mutate({
                        ...preferences,
                        anthropic_default_opus_model: e.target.value || null,
                      })
                    }
                  }}
                />
              </InlineField>

              <InlineField
                label="Sonnet Model"
                description="ANTHROPIC_DEFAULT_SONNET_MODEL — for sonnet or opusplan when not in Plan Mode"
              >
                <Input
                  className="w-64"
                  placeholder="e.g. anthropic/claude-sonnet-4"
                  value={preferences?.anthropic_default_sonnet_model ?? ''}
                  onChange={e => {
                    if (preferences) {
                      savePreferences.mutate({
                        ...preferences,
                        anthropic_default_sonnet_model: e.target.value || null,
                      })
                    }
                  }}
                />
              </InlineField>

              <InlineField
                label="Subagent Model"
                description="CLAUDE_CODE_SUBAGENT_MODEL — for sub-agents"
              >
                <Input
                  className="w-64"
                  placeholder="e.g. @preset/glm4-7-cerebras"
                  value={preferences?.claude_code_subagent_model ?? ''}
                  onChange={e => {
                    if (preferences) {
                      savePreferences.mutate({
                        ...preferences,
                        claude_code_subagent_model: e.target.value || null,
                      })
                    }
                  }}
                />
              </InlineField>
            </>
          )}
        </div>
      </SettingsSection>
    </div>
  )
}
