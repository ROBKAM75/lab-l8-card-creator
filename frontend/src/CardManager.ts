import {
  WalletClient,
  PushDrop,
  Utils,
  LockingScript,
  WalletProtocol
} from '@bsv/sdk'
import { v4 as uuidv4 } from 'uuid'

export interface CardData {
  name: string
  description: string
  rarity: string
  ability: string
  history: string
  sats: number
  txid: string
  outputIndex: number
  outputScript: string
  keyID: string
  envelope?: any
}

const PROTOCOL_ID: WalletProtocol = [1, 'card collectibles']
const BASKET_NAME = 'cards'

const walletClient = new WalletClient('json-api', 'localhost')
const pushdrop = new PushDrop(walletClient)

function generateUniqueKeyID(): string {
  return uuidv4()
}

export async function createCard(card: Omit<CardData, 'txid' | 'outputIndex' | 'outputScript' | 'envelope' | 'keyID'>): Promise<void> {
  try {
    // 1. Generate a unique keyID for this card
    const keyID = generateUniqueKeyID()

    // 2. Create card attributes object
    const cardAttributes = {
      name: card.name,
      description: card.description,
      rarity: card.rarity,
      ability: card.ability
    }

    // 3. Convert to byte array (PushDrop field)
    const fields = [Utils.toArray(JSON.stringify(cardAttributes), 'utf8')]

    // 4. Create PushDrop locking script
    const lockingScript: LockingScript = await pushdrop.lock(
      fields,
      PROTOCOL_ID,
      keyID,
      'self',
      true,  // forSelf
      false  // includeSignature
    )

    // 5. Create custom instructions (for history and keyID)
    const customInstructions = JSON.stringify({
      keyID: keyID,
      history: card.history
    })

    // 6. Create the transaction
    await walletClient.createAction({
      description: `Create card: ${card.name}`,
      outputs: [{
        lockingScript: lockingScript.toHex(),
        satoshis: card.sats,
        basket: BASKET_NAME,
        customInstructions: customInstructions,
        outputDescription: `Card: ${card.name}`
      }],
      options: {
        acceptDelayedBroadcast: true
      }
    })

    console.log('Card created successfully:', card.name)
  } catch (error: any) {
    console.error('Error creating card:', error)
    throw error
  }
}

export async function loadCards(): Promise<CardData[]> {
  try {
    // 1. Get locking scripts for decoding card data
    const scriptsResult = await walletClient.listOutputs({
      basket: BASKET_NAME,
      include: 'locking scripts',
      includeCustomInstructions: true
    })

    // 2. Get BEEF data for redemption
    const beefResult = await walletClient.listOutputs({
      basket: BASKET_NAME,
      include: 'entire transactions',
      includeCustomInstructions: false  // Don't need it twice
    })

    console.log('Scripts result:', scriptsResult.outputs.length, 'outputs');
    console.log('BEEF available:', beefResult.BEEF ? 'YES' : 'NO');

    // Store BEEF globally for redemption (we'll improve this later)
    (window as any).__cardsBEEF = beefResult.BEEF;

    const cards: CardData[] = []

    // 3. Process each output from scriptsResult (has locking scripts)
    for (const output of scriptsResult.outputs) {
      try {
        if (!output.lockingScript) continue

        // Decode PushDrop token
        const lockingScriptObj = LockingScript.fromHex(output.lockingScript)
        const decoded = PushDrop.decode(lockingScriptObj)

        // Parse card attributes
        const cardAttributesBytes = decoded.fields[0]
        const cardAttributesString = Utils.toUTF8(cardAttributesBytes)
        const cardAttributes = JSON.parse(cardAttributesString)

        // Extract keyID and history
        let keyID = ''
        let history = ''
        
        if (output.customInstructions) {
          try {
            const instructions = JSON.parse(output.customInstructions)
            keyID = instructions.keyID || ''
            history = instructions.history || ''
          } catch (e) {
            console.error('Error parsing custom instructions:', e)
          }
        }

        // Parse outpoint
        const outpointParts = output.outpoint.split('.')
        const txid = outpointParts[0] || ''
        const vout = parseInt(outpointParts[1] || '0')

        // Create CardData object
        const card: CardData = {
          name: cardAttributes.name || '',
          description: cardAttributes.description || '',
          rarity: cardAttributes.rarity || '',
          ability: cardAttributes.ability || '',
          history: history,
          sats: output.satoshis,
          txid: txid,
          outputIndex: vout,
          outputScript: output.lockingScript || '',
          keyID: keyID,
          envelope: undefined
        }

        cards.push(card)
      } catch (error) {
        console.error('Error processing output:', error)
      }
    }

    console.log('Loaded', cards.length, 'cards')
    return cards

  } catch (error) {
    console.error('Error loading cards:', error)
    throw error
  }
}
export async function redeemCard(card: CardData): Promise<void> {
  try {
    // Get the stored BEEF
    const inputBEEF = (window as any).__cardsBEEF

    if (!inputBEEF) {
      throw new Error('Transaction data not available. Please refresh the page.')
    }

    // Convert lockingScript hex to LockingScript object
    const lockingScriptObj = LockingScript.fromHex(card.outputScript)
    
    // Create unlocking script template
    const unlocker = pushdrop.unlock(
      PROTOCOL_ID,
      card.keyID,
      'self',
      'all',
      false,
      card.sats,
      lockingScriptObj
    )

    // Get the estimated script length
    const scriptLength = await unlocker.estimateLength()

    // Redeem the card with BEEF
    await walletClient.createAction({
      description: `Redeem card: ${card.name}`,
      inputBEEF: inputBEEF,
      inputs: [{
        outpoint: `${card.txid}.${card.outputIndex}`,
        unlockingScriptLength: scriptLength,
        inputDescription: `Spending ${card.name}`
      }]
    })

    console.log('Card redeemed successfully:', card.name)
  } catch (error: any) {
    console.error('Error redeeming card:', error)
    throw error
  }
}