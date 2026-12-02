<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import VPNavBarSearch from 'vitepress/dist/client/theme-default/components/VPNavBarSearch.vue'
import { communityUrl, forwardSearchTyping, resolveHeroText, resolveTagline, supportUrl } from '../lib/home'

const { frontmatter: data, site } = useData()

const heroText = computed(() => resolveHeroText(data.value, site.value.title))
const tagline = computed(() => resolveTagline(data.value, site.value.description))
const support = computed(() => supportUrl(data.value))
const community = computed(() => communityUrl(data.value))

function onSearchKeydown(event: KeyboardEvent): void {
  void forwardSearchTyping(event, document, (callback) => window.setTimeout(callback, 16))
}
</script>

<template>
  <main id="test-deployment-01" class="home" aria-labelledby="main-title">
    <div class=" m-0 p-0">
      <div class="bg-modyo">
        <div class="bg-dark">
          <div class="container pb-0 pb-md-5 pt-5 mt-5 bg-hero">
            <div class="row d-flex align-items-center">
              <div class="col-12 col-md-6 my-5">
                <h1 class="top-green text-white m-0 mb-2" style="font-size: 4rem;">{{ heroText }}</h1>
                <h3 class="text-white m-0" style="font-size: 2rem;font-weight: normal;">{{ tagline }}</h3>
              </div>
            </div>
          </div>
        </div>

        <div class="half-dark search mb-5 pb-md-5">
          <div class="container">
            <div class="row justify-content-center">
              <div class="col-12 col-md-9">
                <div class="bg-white shadow p-5 search_box rounded">
                  <div class="m-0 m-md-3">
                    <h3 class="m-0 mb-3 text-center w-100">{{ data.search }} <span class="text-primary">Modyo Docs</span></h3>
                    <form id="search-form" class="algolia-search-wrapper search-box" role="search" @submit.prevent @keydown="onSearchKeydown">
                      <span class="algolia-autocomplete" style="position: relative; display: inline-block; direction: ltr;">
                        <VPNavBarSearch />
                      </span>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="pb-5 mb-5">
        <div class="container">
          <div class="mb-5">
            <h3 class="m-0 mb-2 text-center"><span class="text-primary">Modyo</span> Platform</h3>
            <h5 class="text-muted m-0 text-center">{{data.platformText}}</h5>
          </div>
          <div class="row">
            <div class="col-12 col-sm-6 col-lg-3 d-flex mb-4">
              <a :href="data.ChannelsUrl" class="card bg-white shadow p-4">
                <img :src="data.ChannelsImg" :alt="data.ChannelsAlt"
                  style="width: 60px">
                <h3 class="mt-0 mb-2" style="font-size: 1.5rem;">{{ data.ChannelsTitle }}</h3>
                <p class="text-muted small mb-0">{{ data.ChannelsText }}</p>
              </a>
            </div>
            <div class="col-12 col-sm-6 col-lg-3 d-flex mb-4">
              <a :href="data.ContentUrl" class="card bg-white shadow p-4">
                <img :src="data.ContentImg" :alt="data.ContentAlt" style="width: 60px">
                <h3 class="mt-0 mb-2" style="font-size: 1.5rem;">{{ data.ContentTitle }}</h3>
                <p class="text-muted small mb-0">{{ data.ContentText }}</p>
              </a>
            </div>
            <div class="col-12 col-sm-6 col-lg-3 d-flex mb-4">
              <a :href="data.CustomersUrl" class="card bg-white shadow p-4">
                <img :src="data.CustomersImg" :alt="data.CustomersAlt" style="width: 60px">
                <h3 class="mt-0 mb-2" style="font-size: 1.5rem;">{{ data.CustomersTitle }}</h3>
                <p class="text-muted small mb-0">{{ data.CustomersText }}</p>
              </a>
            </div>
            <div class="col-12 col-sm-6 col-lg-3 d-flex mb-4">
              <a :href="data.InsightsUrl" class="card bg-white shadow p-4">
                <img :src="data.InsightsImg" :alt="data.InsightsAlt" style="width: 60px">
                <h3 class="mt-0 mb-2" style="font-size: 1.5rem;">{{ data.InsightsTitle }}</h3>
                <p class="text-muted small mb-0">{{ data.InsightsText }}</p>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="first_steps container">
        <div class="mb-5">
          <h3 class="m-0 mb-2 text-center">{{data.FirstStepsTitle}} <span class="text-primary">Modyo</span>
          </h3>
          <h5 class="text-muted m-0 text-center">{{data.FirstStepsText}}</h5>
        </div>
        <div class="row justify-content-center mb-5">
          <div class="col-12 col-sm-6 col-md-4 d-flex mb-4">
            <a :href="data.FirstSteps1Url" class="card bg-white shadow p-4">
              <div class="d-flex align-items-start">
                <img :src="data.FirstSteps1Img" :alt="data.FirstSteps1Alt" style="width: 50px">
                <div class="ml-2">
                  <h3 class="mt-0 mb-2" style="font-size: 1.3rem;">{{data.FirstSteps1Title}}</h3>
                  <p class="text-muted small mb-0 mt-0">{{data.FirstSteps1Text}}</p>
                </div>
              </div>
            </a>
          </div>
          <div class="col-12 col-sm-6 col-md-4 d-flex mb-4">
            <a :href="data.FirstSteps2Url" class="card bg-white shadow p-4">
              <div class="d-flex align-items-start">
                <img :src="data.FirstSteps2Img" :alt="data.FirstSteps2Alt" style="width: 50px">
                <div class="ml-2">
                  <h3 class="mt-0 mb-2" style="font-size: 1.3rem;">{{data.FirstSteps2Title}}</h3>
                  <p class="text-muted small mb-0 mt-0">{{data.FirstSteps2Text}}</p>
                </div>
              </div>
            </a>
          </div>
          <div class="col-12 col-sm-6 col-md-4 d-flex mb-4">
            <a :href="data.FirstSteps3Url" class="card bg-white shadow p-4">
              <div class="d-flex align-items-start">
                <img :src="data.FirstSteps3Img" :alt="data.FirstSteps3Alt" style="width: 50px">
                <div class="ml-2">
                  <h3 class="mt-0 mb-2" style="font-size: 1.3rem;">{{data.FirstSteps3Title}}</h3>
                  <p class="text-muted small mb-0 mt-0">{{data.FirstSteps3Text}}</p>
                </div>
              </div>
            </a>
          </div>
          <div class="col-12 col-sm-6 col-md-4 d-flex mb-4">
            <a :href="data.FirstSteps4Url" class="card bg-white shadow p-4">
              <div class="d-flex align-items-start">
                <img :src="data.FirstSteps4Img" :alt="data.FirstSteps4Alt" style="width: 50px">
                <div class="ml-2">
                  <h3 class="mt-0 mb-2" style="font-size: 1.3rem;">{{data.FirstSteps4Title}}</h3>
                  <p class="text-muted small mb-0 mt-0">{{data.FirstSteps4Text}}</p>
                </div>
              </div>
            </a>
          </div>
          <div class="col-12 col-sm-6 col-md-4 d-flex mb-4">
            <a :href="data.FirstSteps5Url" class="card bg-white shadow p-4">
              <div class="d-flex align-items-start">
                <img :src="data.FirstSteps5Img" :alt="data.FirstSteps5Alt" style="width: 50px">
                <div class="ml-2">
                  <h3 class="mt-0 mb-2" style="font-size: 1.3rem;">{{data.FirstSteps5Title}}</h3>
                  <p class="text-muted small mb-0 mt-0">{{data.FirstSteps5Text}}</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div class="container tutorials">
        <div class="row align-items-center my-5 pt-5 pb-md-5">
          <div class="col-12 col-md-6">
            <img
              src="https://cloud.modyocdn.com/uploads/31428786-0d19-4d5e-b0dc-a3fcda2160c1/original/Digital_Products_with_Micro_Frontends.png"
              alt="digital products with micro frontends">
          </div>
          <div class="col-12 col-md-6">
            <div class="m-0 m-md-3">
              <h3 class="m-0 mb-3 w-100">Modyo 
                <span class="text-primary">{{data.architecture}}</span>
              </h3>
              <h5 class="text-muted mt-0 mb-5">{{data.architectureText}}</h5>
              <div class="a_arrow">
                <a :href="data.architectureUrl" class="text-dark">{{data.architectureTitle}} <img
                    src="https://cloud.modyocdn.com/uploads/320ed6bc-5f00-4203-af7f-7ba55f2294c1/original/mdi_arrow_right_alt.png"></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="container mb-5 py-5">
        <div class="row no-gutters bg-dark">
          <div class="col-12 col-md-6"
            style="background-image: url(https://cloud.modyocdn.com/uploads/52aefd55-ba90-4542-92d5-08a57bf97f80/original/img_bcibank.jpg);background-size: cover;background-repeat: no-repeat;">
          </div>
          <div class="col-12 col-md-6">
            <div class="m-4 p-3 p-md-5">
              <h3 class="m-0 mb-1 w-100 text-white" style="font-size: 2.5rem;line-height: 1.1;">{{data.DontMiss}}
                <span class="text-primary">Modyo</span></h3>
              <h5 class="text-muted mt-0 mb-4">{{data.DontMissText}}</h5>
              <div class="a_arrow">
                <a :href="data.releaseUrl" class="text-white">{{data.releaseText}} <img
                    src="https://cloud.modyocdn.com/uploads/320ed6bc-5f00-4203-af7f-7ba55f2294c1/original/mdi_arrow_right_alt.png"></a>
                <a :href="data.roadmapUrl" target="_blank" class="text-white">{{data.roadmapText}} <img
                    src="https://cloud.modyocdn.com/uploads/320ed6bc-5f00-4203-af7f-7ba55f2294c1/original/mdi_arrow_right_alt.png"></a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="bg-dark py-5 more-help  bg-ornamental">
        <div class="container my-5">
          <h3 class="m-0 mb-1 w-100 text-white text-center">{{data.communityTitle}}</h3>
          <h5 class="text-white text-center mt-0 mb-2">{{data.communityText}}</h5>
          <div class="d-flex flex-wrap justify-content-center">
            <a :href="support" target="_blank" class="btn btn-lg btn-primary m-3">Modyo Support</a>
            <a :href="community" target="_blank" class="btn btn-lg btn-outline-primary m-3">Modyo Community</a>
          </div>
        </div>
      </div>
      <div class="footer" v-if="data.footer">
        {{ data.footer }}
      </div>
    </div>
  </main>
</template>
